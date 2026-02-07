import { QdrantClient } from "@qdrant/js-client-rest";
import { config } from "../config.js";

const client = new QdrantClient({
  url: config.qdrantUrl
});

export const ensureCollection = async (vectorSize) => {
  const collections = await client.getCollections();
  const exists = collections.collections?.some(
    (collection) => collection.name === config.qdrantCollection
  );

  if (exists) {
    return;
  }

  await client.createCollection(config.qdrantCollection, {
    vectors: {
      size: vectorSize,
      distance: "Cosine"
    }
  });
};

export const upsertPoints = async (points) => {
  if (!points.length) {
    return;
  }

  await client.upsert(config.qdrantCollection, {
    points
  });
};

export const searchPoints = async (vector, limit) => {
  return client.search(config.qdrantCollection, {
    vector,
    limit,
    with_payload: true
  });
};
