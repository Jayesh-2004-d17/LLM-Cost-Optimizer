import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";

import { optimizeMultipleWorkloads } from "./optimizer";
import { parseWorkloadDescription } from "./aiService";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { sendReportEmail } from "./emailService";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "100kb" }));

// General API rate limit: 100 requests per 15 minutes
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

// AI endpoint rate limit: 10 requests per 15 minutes
const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "AI request limit reached. Please try again later.",
  },
});

app.use("/api", apiLimiter);

// Test API
app.get("/", (req, res) => {
  res.send("LLM Cost Optimizer Backend is running!");
});

// Health check API
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Backend API is working!",
  });
});

// Optimization API
app.post("/api/optimize", (req, res) => {
  try {
    const { workloads } = req.body ?? {};

    if (!Array.isArray(workloads) || workloads.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one workload is required",
      });
    }

    if (workloads.length > 50) {
      return res.status(400).json({
        success: false,
        message: "Maximum 50 workloads are allowed",
      });
    }

    const result = optimizeMultipleWorkloads(workloads);

    return res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message:
        error instanceof Error ? error.message : "Optimization failed",
    });
  }
});

// AI Intake API
app.post("/api/ai-intake", aiLimiter, async (req, res) => {
  try {
    const { description } = req.body ?? {};

    if (typeof description !== "string" || !description.trim()) {
      return res.status(400).json({
        success: false,
        message: "Workload description is required",
      });
    }

    if (description.length > 5000) {
      return res.status(400).json({
        success: false,
        message: "Description must be under 5000 characters",
      });
    }

    const workload = await parseWorkloadDescription(description);

    return res.json({
      success: true,
      data: workload,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "AI intake failed";

    const status = message.includes("Daily AI spending limit")
      ? 429
      : 400;

    return res.status(status).json({
      success: false,
      message,
    });
  }
});


// Public Report Storage API

const reportsDirectory = path.join(process.cwd(), "data");
const reportsFilePath = path.join(reportsDirectory, "reports.json");

// Save actual optimization report
app.post("/api/reports", async (req, res) => {
  try {
    const { reportId, report } = req.body ?? {};

    if (
      typeof reportId !== "string" ||
      !/^[a-zA-Z0-9-]{3,100}$/.test(reportId) ||
      !report ||
      typeof report !== "object" ||
      Array.isArray(report)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid report information",
      });
    }

    await mkdir(reportsDirectory, { recursive: true });

    let reports: any[] = [];

    try {
      const content = await readFile(reportsFilePath, "utf-8");
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed)) reports = parsed;
    } catch {
      reports = [];
    }

    // Store only public report data, not contact details.
    const publicReport = {
      reportId,
      currentMonthlySpend: report.currentMonthlySpend,
      optimizedMonthlySpend: report.optimizedMonthlySpend,
      monthlySavings: report.monthlySavings,
      annualSavings: report.annualSavings,
      meterlineDiscountPercent: report.meterlineDiscountPercent,
      meterlineAdditionalMonthlySavings:
        report.meterlineAdditionalMonthlySavings,
      meterlineEffectiveMonthlySpend:
        report.meterlineEffectiveMonthlySpend,
      workloads: report.workloads,
      savingsByStrategy: report.savingsByStrategy,
      topRecommendedModels: report.topRecommendedModels || [],
      createdAt: new Date().toISOString(),
    };

    reports = reports.filter((item) => item.reportId !== reportId);
    reports.push(publicReport);

    await writeFile(
      reportsFilePath,
      JSON.stringify(reports, null, 2)
    );

    return res.status(201).json({
      success: true,
      message: "Public report saved successfully",
      reportId,
    });
  } catch (error) {
    console.error("Public report save error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save public report",
    });
  }
});

// Retrieve public report by ID
app.get("/api/reports/:reportId", async (req, res) => {
  try {
    const { reportId } = req.params;

    const content = await readFile(reportsFilePath, "utf-8");
    const reports = JSON.parse(content);

    const report = reports.find(
      (item: any) => item.reportId === reportId
    );

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found",
      });
    }

    return res.json({
      success: true,
      data: report,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: "Report not found",
    });
  }
});



// Save Report / Lead Capture API
app.post("/api/leads", async (req, res) => {
  try {
    const { email, companyName, role, monthlySpend, reportId } =
      req.body ?? {};

    if (
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
      });
    }

    if (
      typeof reportId !== "string" ||
      !reportId.trim() ||
      [companyName, role, monthlySpend].some(
        (value) => value !== undefined && typeof value !== "string"
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid lead information",
      });
    }

    const dataDirectory = path.join(process.cwd(), "data");
    const filePath = path.join(dataDirectory, "leads.json");

    await mkdir(dataDirectory, { recursive: true });

    let leads = [];

    try {
      const fileContent = await readFile(filePath, "utf-8");
      leads = JSON.parse(fileContent);

      if (!Array.isArray(leads)) {
        leads = [];
      }
    } catch {
      leads = [];
    }

    const newLead = {
      id: randomUUID(),
      email: email.trim(),
      companyName: companyName?.trim() || "",
      role: role || "",
      monthlySpend: monthlySpend || "",
      reportId: reportId.trim(),
      createdAt: new Date().toISOString(),
    };

    leads.push(newLead);

    await writeFile(filePath, JSON.stringify(leads, null, 2));

    // Send report link through email
    try {
      await sendReportEmail(email.trim(), reportId.trim());

      return res.status(201).json({
        success: true,
        emailSent: true,
        message: "Report saved and email sent successfully",
      });
    } catch (emailError) {
      console.error("Email sending error:", emailError);

      return res.status(201).json({
        success: true,
        emailSent: false,
        message: "Report saved, but email could not be sent",
      });
    }
  } catch (error) {
    console.error("Lead save error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save report",
    });
  }
});

const PORT = Number(process.env.PORT) || 5000;

export default app;

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}