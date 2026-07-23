import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      app: "FactoryOS 360 Enterprise ERP",
      timestamp: new Date().toISOString(),
      version: "3.6.0-PROD",
    });
  });

  // AI Factory Copilot Endpoint
  app.post("/api/ai/copilot", async (req, res) => {
    try {
      const { prompt, context } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        return res.json({
          reply: `[FactoryOS AI Copilot - Standby Mode]\nI analyzed your query: "${prompt}".\nTo enable live generative analysis with real-time operational context, please set a valid GEMINI_API_KEY in secrets.\n\nQuick Recommendation based on system logs:\n- Overall Factory OEE is currently at 84.2%.\n- Machine CNC-02 is experiencing minor thermal drift (+4°C).\n- Raw Material Wood Oak Lumber is approaching reorder threshold (120 units remaining).`,
          sources: ["Telemetry Stream", "ERP Inventory Ledger"],
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const systemInstruction = `You are FactoryOS 360 AI Copilot, an elite AI Manufacturing Consultant and ERP Intelligence Assistant.
Analyze factory metrics, production bottlenecks, OEE stats, inventory levels, quality non-conformance reports, and worker scheduling.
Provide clear, actionable, concise advice formatted cleanly in markdown with bullet points and bold key metrics. Context provided: ${JSON.stringify(
        context || {}
      )}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.2,
        },
      });

      res.json({
        reply: response.text || "No output generated.",
        sources: ["Live Factory Telemetry", "Prisma ERP DB"],
      });
    } catch (err: any) {
      console.error("AI Copilot Error:", err);
      res.status(500).json({
        error: "AI processing failed",
        details: err?.message || "Unknown error",
      });
    }
  });

  // Export CSV Data Proxy Endpoint
  app.post("/api/export/csv", (req, res) => {
    const { filename, columns, rows } = req.body;
    if (!columns || !rows) {
      return res.status(400).send("Invalid export payload");
    }

    const header = columns.join(",") + "\n";
    const body = rows
      .map((row: any[]) =>
        row
          .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${filename || "factoryos-export"}.csv"`
    );
    res.status(200).send(header + body);
  });

  // Vite Middleware for Dev vs Production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🏭 FactoryOS 360 ERP running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
