import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: "82im78ef",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: true,
});