import { Router, Request, Response } from "express";
import { validateAiRequest, AiRequest } from "../middleware/validate";
import { generateResponse } from "../services/openai";

const router: Router = Router();

router.post(
  "/",
  validateAiRequest,
  async (req: Request<object, object, AiRequest>, res: Response) => {
    try {
      const { prompt } = req.body;
      const result = await generateResponse(prompt);

      res.json({
        success: true,
        data: result,
      });
    } catch (err: unknown) {
      // Handle OpenAI-specific errors
      if (err && typeof err === "object" && "status" in err) {
        const apiErr = err as { status: number; message: string };
        const status = apiErr.status;

        if (status === 401) {
          res.status(502).json({
            error: "AI service authentication failed",
          });
          return;
        }

        if (status === 429) {
          res.status(503).json({
            error: "AI service is temporarily overloaded. Try again later.",
          });
          return;
        }

        if (status === 400) {
          res.status(400).json({
            error: "Invalid request sent to AI service",
          });
          return;
        }

        res.status(502).json({
          error: "AI service returned an error",
        });
        return;
      }

      console.error("[AI Route]", err);
      res.status(500).json({
        error: "An unexpected error occurred",
      });
    }
  }
);

export default router;
