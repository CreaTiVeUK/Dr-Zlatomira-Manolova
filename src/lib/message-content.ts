import { z } from "zod";

// Stored and shown as plain text: React escapes it on render and emails are
// text-only, so it is saved exactly as typed. Never strip "<" or ">": a
// note like "temperature < 38, > 37.5" must reach the doctor intact.
export const messageContentSchema = z.string().trim().min(1).max(2000);
