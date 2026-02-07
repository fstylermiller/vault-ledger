export const chunkText = (text, size, overlap) => {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) {
    return [];
  }

  const chunks = [];
  let start = 0;

  while (start < clean.length) {
    const end = Math.min(start + size, clean.length);
    chunks.push(clean.slice(start, end));
    if (end === clean.length) {
      break;
    }
    start = Math.max(0, end - overlap);
  }

  return chunks;
};
