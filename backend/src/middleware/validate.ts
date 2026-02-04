import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { MAX_PROMPT_LENGTH } from "../constants/openAI";

export const aiRequestSchema = z.object({
  prompt: z
    .string({ required_error: "prompt is required" })
    .min(1, "prompt cannot be empty")
    .max(MAX_PROMPT_LENGTH, `prompt exceeds ${MAX_PROMPT_LENGTH} characters`),
});

export type AiRequest = z.infer<typeof aiRequestSchema>;

export function validateAiRequest(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const result = aiRequestSchema.safeParse(req.body);

  if (!result.success) {
    const errors = result.error.flatten().fieldErrors;
    res.status(400).json({
      error: "Validation failed",
      details: errors,
    });
    return;
  }

  req.body = result.data;
  next();
}
