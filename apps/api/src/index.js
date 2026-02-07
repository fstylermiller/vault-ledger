import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import multer from "multer";
import { config } from "./config.js";
import { parseFile } from "./utils/parse.js";
import { ingestDocument } from "./ingest.js";
import { ensureCollection } from "./utils/qdrant.js";
import { getEmbeddingSize } from "./utils/ollama.js";
import { answerQuestion } from "./rag.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, "..", "uploads");

const upload = multer({ dest: uploadDir });
const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/upload", upload.array("files"), async (req, res) => {
  try {
    const files = req.files || [];
    const results = [];

    for (const file of files) {
      const docId = `${Date.now()}-${file.originalname}`;
      const text = await parseFile(file.path, file.originalname, file.mimetype);
      const trimmed = text.trim();

      if (!trimmed) {
        results.push({
          docId,
          fileName: file.originalname,
          warning: "No readable text found"
        });
        continue;
      }

      const ingestResult = await ingestDocument({
        docId,
        text: trimmed,
        fileName: file.originalname
      });

      results.push({
        ...ingestResult,
        fileName: file.originalname
      });
    }

    res.json({ results });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/query", async (req, res) => {
  try {
    const { question } = req.body || {};
    if (!question) {
      res.status(400).json({ error: "Question is required" });
      return;
    }

    const response = await answerQuestion(question);
    res.json(response);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const start = async () => {
  await fs.mkdir(uploadDir, { recursive: true });
  const vectorSize = await getEmbeddingSize();
  await ensureCollection(vectorSize);

  app.listen(config.port, () => {
    console.log(`API listening on ${config.port}`);
  });
};

start();
