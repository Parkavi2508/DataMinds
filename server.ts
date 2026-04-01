import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import fs from "fs";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Database / Feedback Storage
  const FEEDBACK_FILE = path.join(process.cwd(), "feedback.json");
  if (!fs.existsSync(FEEDBACK_FILE)) {
    fs.writeFileSync(FEEDBACK_FILE, JSON.stringify([]));
  }

  // R1 & R9: Mock External API for Reviews
  app.get("/api/external-reviews", (req, res) => {
    const mockReviews = [
      { id: 1, text: "The battery life is amazing, but the screen is a bit dim.", date: "2024-03-20" },
      { id: 2, text: "Terrible customer service. I waited for 2 hours!", date: "2024-03-21" },
      { id: 3, text: "Simply the best purchase I've made this year.", date: "2024-03-22" },
      { id: 4, text: "It's okay. Not great, not bad. Just average.", date: "2024-03-23" },
      { id: 5, text: "Oh great, another broken charger. Just what I needed.", date: "2024-03-24" }
    ];
    res.json(mockReviews);
  });

  // R10: Feedback Endpoint
  app.post("/api/feedback", (req, res) => {
    const feedback = req.body;
    const data = JSON.parse(fs.readFileSync(FEEDBACK_FILE, "utf-8"));
    data.push({ ...feedback, timestamp: new Date().toISOString() });
    fs.writeFileSync(FEEDBACK_FILE, JSON.stringify(data, null, 2));
    res.json({ status: "success" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
