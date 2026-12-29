import type { APIRoute } from "astro";
import { ardResponse } from "#lib/ai/ard.js";

// Older path of the same file, some readers still ask for it.
export const GET: APIRoute = () => ardResponse();
