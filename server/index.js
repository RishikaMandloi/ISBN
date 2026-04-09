import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import Entry from "./models/Entry.js";

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);
const mongoUri = process.env.MONGODB_URI;
const allowedOrigin = process.env.CLIENT_ORIGIN;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.resolve(__dirname, "../dist");

app.use(
  cors({
    origin(origin, callback) {
      if (!allowedOrigin || !origin || origin === allowedOrigin) {
        callback(null, true);
        return;
      }

      callback(new Error("Not allowed by CORS"));
    },
  })
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/entries", async (_req, res) => {
  try {
    const entries = await Entry.find().sort({ createdAt: 1, _id: 1 }).lean();
    res.json(entries);
  } catch (error) {
    res.status(500).json({ message: "Failed to load entries." });
  }
});

app.post("/api/entries", async (req, res) => {
  try {
    console.log("POST /api/entries payload:", req.body);
    const entry = await Entry.create(req.body);
    res.status(201).json(entry);
  } catch (error) {
    console.error("Create entry error:", error);
    res.status(400).json({ message: error.message || "Failed to save entry." });
  }
});

app.put("/api/entries/:id", async (req, res) => {
  try {
    console.log(`PUT /api/entries/${req.params.id} payload:`, req.body);
    const entry = await Entry.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!entry) {
      return res.status(404).json({ message: "Entry not found." });
    }

    res.json(entry);
  } catch (error) {
    console.error("Update entry error:", error);
    res.status(400).json({ message: error.message || "Failed to update entry." });
  }
});

app.use(express.static(distPath));

app.get("/{*splat}", (req, res, next) => {
  if (req.path.startsWith("/api")) {
    return next();
  }

  res.sendFile(path.join(distPath, "index.html"));
});

app.listen(port, async () => {
  if (!mongoUri) {
    console.error("MONGODB_URI is missing in .env");
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri);
    console.log(`MongoDB connected. API running on http://localhost:${port}`);
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
});
