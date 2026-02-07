import { config } from "./config.js";
import { embedText, chatWithModel } from "./utils/ollama.js";
import { searchPoints } from "./utils/qdrant.js";

const buildContext = (results) => {
  return results
    .map((result, index) => {
      const payload = result.payload || {};
      const source = payload.fileName || payload.docId || `chunk-${index + 1}`;
      const text = payload.text || "";
      return `Source: ${source}\n${text}`;
    })
    .join("\n\n");
};

export const answerQuestion = async (question) => {
  const queryVector = await embedText(question);
  const results = await searchPoints(queryVector, config.topK);
  const context = buildContext(results);

  const systemPrompt =
    "You are a local financial assistant. Answer using the provided context. " +
    "If the context is insufficient, say you do not have enough information. " +
    "Do not provide financial advice; provide informational guidance only.";

  const userPrompt = `Question: ${question}\n\nContext:\n${context}`;

  const answer = await chatWithModel([
    { role: "system", content: systemPrompt },
    { role: "user", content: userPrompt }
  ]);

  const sources = results.map((result) => result.payload?.fileName).filter(Boolean);

  return {
    answer,
    sources
  };
};
