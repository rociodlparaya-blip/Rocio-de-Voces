import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

/**
 * Writes from the server (the daily Instagram sync). The token never reaches the browser; this
 * module is only imported by route handlers.
 */
export function writeClient() {
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!token)
    throw new Error("Falta la variable de entorno SANITY_API_WRITE_TOKEN.");
  return createClient({
    projectId,
    dataset,
    apiVersion,
    token,
    useCdn: false,
    perspective: "raw",
  });
}
