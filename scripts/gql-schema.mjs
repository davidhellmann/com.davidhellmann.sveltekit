import { spawnSync } from "node:child_process";

const url = process.env.GQL_API_URL;
const token = process.env.GQL_API_TOKEN;

if (!url || !token) {
  console.error("Missing GQL_API_URL or GQL_API_TOKEN in environment.");
  process.exit(1);
}

const existingOptions = process.env.NODE_OPTIONS ? `${process.env.NODE_OPTIONS} ` : "";
const result = spawnSync(
  "pnpm",
  [
    "exec",
    "gql.tada",
    "generate",
    "schema",
    url,
    "--header",
    `Authorization: Bearer ${token}`,
    "--output",
    "./src/lib/graphql/schema.graphql"
  ],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      NODE_OPTIONS: `${existingOptions}--use-system-ca`.trim()
    }
  }
);

process.exit(result.status ?? 1);
