# LLM Cost Optimizer — Frontend

The frontend of LLM Cost Optimizer is a responsive web application built with React and TypeScript. It allows users to enter LLM workloads, analyze estimated API costs, and view optimization recommendations through an interactive dashboard.

## Features

- Interactive workload input form
- Support for multiple workloads
- Model provider and model tier selection
- Quality requirement selection
- Prompt caching and batch processing configuration
- Backend API integration for cost optimization
- Results dashboard with monthly and annual savings
- Data visualization using charts
- Workload form state persistence using localStorage
- Responsive user interface

## Tech Stack

- React
- TypeScript
- Tailwind CSS
- React Router
- Recharts
- Lucide React
- Vite

## Getting Started

### 1. Navigate to the frontend directory

cd frontend


### 2. Install dependencies

npm install

### 3. Start the development server

npm run dev


Open the local URL displayed in your terminal.

## Backend Connection

The frontend communicates with the Express backend through the API service:

http://localhost:5000/api/optimize


Make sure the backend server is running before submitting workloads for optimization.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build production application |
| `npm run preview` | Preview production build |

## Project Structure

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── types/
│   └── ...
├── services/
│   └── api.ts
├── public/
├── package.json
└── README.md


## Note

The frontend displays optimization estimates received from the backend. Actual savings depend on model pricing, workload characteristics, and optimization assumptions.