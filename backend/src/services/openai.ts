import OpenAI from "openai";
import { env } from "../config/env";
import { MAX_OUTPUT_TOKENS, MODEL } from "../constants/openAI";

const client = new OpenAI({ apiKey: env.OPENAI_API_KEY });


interface AiResponse {
  content: string;
  model: string;
  usage: {
    input_tokens: number;
    output_tokens: number;
  };
}

export async function generateResponse(prompt: string): Promise<AiResponse> {
  const response = await client.responses.create({
    model: MODEL,
    input: prompt,
    max_output_tokens: MAX_OUTPUT_TOKENS,
  });

  const outputText =
    response.output
      ?.filter((block) => block.type === "message")
      .flatMap((block) => {
        if (block.type === "message") {
          return block.content
            .filter((c) => c.type === "output_text")
            .map((c) => {
              if (c.type === "output_text") return c.text;
              return "";
            });
        }
        return [];
      })
      .join("") || "";

  return {
    content: outputText,
    model: response.model,
    usage: {
      input_tokens: response.usage?.input_tokens ?? 0,
      output_tokens: response.usage?.output_tokens ?? 0,
    },
  };
}
