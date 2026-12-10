import type { RequestHandler } from "./$types";
import { ardResponse } from "#lib/ai/ard.js";

// Legacy ARD discovery path, still read by older Lighthouse releases.
export const GET: RequestHandler = () => ardResponse();
