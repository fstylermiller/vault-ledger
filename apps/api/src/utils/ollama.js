import { config } from "../config.js";

const postJson = async (url, body) => {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`Ollama error: ${response.status} ${message}`);
  }

  return response.json();
};

export const embedText = async (text) => {
  const payload = {
    model: config.ollamaEmbedModel,
    prompt: text
  };

  const data = await postJson(`${config.ollamaBaseUrl}/api/embeddings`, payload);
  return data.embedding;
};

export const getEmbeddingSize = async () => {
  const embedding = await embedText("size-check");
  return embedding.length;
};

export const chatWithModel = async (messages) => {
  const payload = {
    model: config.ollamaChatModel,
    messages,
    stream: false
  };

  const data = await postJson(`${config.ollamaBaseUrl}/api/chat`, payload);
  if (data.message?.content) {
    return data.message.content;
  }

  return data.response || "";
};
