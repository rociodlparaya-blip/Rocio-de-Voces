export const apiVersion = "2025-02-19";

export const projectId = assert(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID, "NEXT_PUBLIC_SANITY_PROJECT_ID");
export const dataset = assert(process.env.NEXT_PUBLIC_SANITY_DATASET, "NEXT_PUBLIC_SANITY_DATASET");

function assert(value: string | undefined, name: string): string {
  if (!value) throw new Error(`Falta la variable de entorno ${name}. Corré \`vercel env pull\`.`);
  return value;
}
