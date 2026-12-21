
import "dotenv/config";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendReportEmail(
  email: string,
  reportId: string
) {
  const appUrl = process.env.APP_URL || "http://localhost:5173";
  const reportUrl = `${appUrl}/report/${reportId}`;

  const { data, error } = await resend.emails.send({
    
    from: "LLM Cost Optimizer <onboarding@resend.dev>",
    to: [email],
    subject: "Your LLM Cost Optimization Report",
    tracking: {
    click: false,
    open: false,
    },
    html: `
      <div style="font-family: Arial, sans-serif; padding: 24px;">
        <h2>Your Optimization Report is Ready!</h2>
        <p>Thank you for using LLM Cost Optimizer.</p>
        <p>Your personalized report is ready to view.</p>
        <a href="${reportUrl}"
           style="display:inline-block;padding:12px 20px;
           background:#2563eb;color:white;text-decoration:none;
           border-radius:6px;">
          View My Report
        </a>
        <p>Report ID: ${reportId}</p>
      </div>
    `,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
