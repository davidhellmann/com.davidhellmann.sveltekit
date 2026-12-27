import type { APIRoute } from "astro";
import { renderLlmsFull } from "#lib/ai/llms.js";
import { getLlmsIndex } from "#lib/graphql/cms-content.js";
import { textResponse } from "#lib/server/text-response.js";

export const GET: APIRoute = async () =>
  textResponse(renderLlmsFull(await getLlmsIndex({ blogLimit: 1000, workLimit: 1000 })));
