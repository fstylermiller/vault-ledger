import fs from "fs/promises";
import path from "path";
import pdfParse from "pdf-parse";
import Tesseract from "tesseract.js";
import sharp from "sharp";

const preprocessImage = async (filePath) => {
  return sharp(filePath)
    .grayscale()
    .normalize()
    .resize({ width: 1600, withoutEnlargement: true })
    .toBuffer();
};

const parsePdf = async (filePath) => {
  const buffer = await fs.readFile(filePath);
  const data = await pdfParse(buffer);
  return data.text || "";
};

const parseTextFile = async (filePath) => {
  return fs.readFile(filePath, "utf8");
};

const parseImage = async (filePath) => {
  const buffer = await preprocessImage(filePath);
  const result = await Tesseract.recognize(buffer, "eng");
  return result.data?.text || "";
};

export const parseFile = async (filePath, originalName, mimeType) => {
  const ext = path.extname(originalName).toLowerCase();

  if (mimeType === "text/plain" || ext === ".txt") {
    return parseTextFile(filePath);
  }

  if (mimeType === "application/pdf" || ext === ".pdf") {
    return parsePdf(filePath);
  }

  if ([".png", ".jpg", ".jpeg"].includes(ext)) {
    return parseImage(filePath);
  }

  throw new Error(`Unsupported file type: ${ext || mimeType}`);
};
