import type { RequestHandler } from "./$types";
import { ardResponse } from "#lib/ai/ard.js";

export const GET: RequestHandler = () => ardResponse();
