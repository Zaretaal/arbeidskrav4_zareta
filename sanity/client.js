import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: "DIN_PROJECT_ID",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: true,
});
export default {
  name: "assignment",
  title: "Arbeidskrav",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Tittel",
      type: "string",
    },
    {
      name: "description",
      title: "Beskrivelse",
      type: "text",
    },
  ],
};