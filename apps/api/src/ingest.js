import { v4 as uuidv4 } from "uuid";
import { chunkText } from "./utils/chunk.js";
import { embedText } from "./utils/ollama.js";
import { upsertPoints } from "./utils/qdrant.js";
import { config } from "./config.js";

export const ingestDocument = async ({ docId, text, fileName }) => {
  const chunks = chunkText(text, config.chunkSize, config.chunkOverlap);
  const points = [];

  for (const [index, chunk] of chunks.entries()) {
    const vector = await embedText(chunk);
    points.push({
      id: uuidv4(),
      vector,
      payload: {
        docId,
        fileName,
        chunkIndex: index,
        text: chunk
      }
    });
  }

  await upsertPoints(points);
  return { docId, chunkCount: points.length };
};
