import type { APIRoute } from "astro";
import { renderLlms } from "#lib/ai/llms.js";
import { getLlmsIndex } from "#lib/graphql/cms-content.js";
import { textResponse } from "#lib/server/text-response.js";

export const GET: APIRoute = async () =>
  textResponse(renderLlms(await getLlmsIndex({ blogLimit: 12, workLimit: 100 })));
