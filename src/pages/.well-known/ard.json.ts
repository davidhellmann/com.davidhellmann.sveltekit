import type { APIRoute } from "astro";
import { ardResponse } from "#lib/ai/ard.js";

export const GET: APIRoute = () => ardResponse();
