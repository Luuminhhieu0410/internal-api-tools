import { useState } from "react";
import { Send, Loader2, AlertCircle } from "lucide-react";
import { MAX_PROMPT_LENGTH } from "../../../backend/src/constants/openAI";

interface ApiResponse {
  success: boolean;
  data?: {
    content: string;
    model: string;
    usage: {
      input_tokens: number;
      output_tokens: number;
    };
  };
  error?: string;
  details?: Record<string, string[]>;
}

export default function Playground() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    setLoading(true);
    setError("");
    setResponse(null);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.trim() }),
      });

      const data: ApiResponse = await res.json();

      if (!res.ok) {
        setError(
          data.error ??
            `Request failed with status ${res.status}`
        );
        return;
      }

      setResponse(data);
    } catch {
      setError("Network error. Is the backend running on port 3001?");
    } finally {
      setLoading(false);
    }
  };

  const charCount = prompt.length;
  const maxChars = MAX_PROMPT_LENGTH;

  return (
    <section>
      <h2
        style={{
          fontSize: 20,
          fontWeight: 700,
          marginBottom: 8,
        }}
      >
        Playground
      </h2>
      <p
        style={{
          color: "var(--text-muted)",
          marginBottom: 24,
          fontSize: 14,
        }}
      >
        Test the API endpoint directly from your browser.
      </p>

      <form onSubmit={handleSubmit}>
        <div style={{ position: "relative", marginBottom: 12 }}>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your prompt here..."
            maxLength={maxChars}
            rows={4}
            style={{
              width: "100%",
              padding: 16,
              paddingBottom: 36,
              borderRadius: "var(--radius-lg)",
              border: "1px solid var(--border-subtle)",
              backgroundColor: "var(--bg-card)",
              color: "var(--text-primary)",
              fontSize: 14,
              fontFamily: "var(--font-sans)",
              lineHeight: 1.6,
              resize: "vertical",
              outline: "none",
              transition: "border-color 200ms",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "var(--accent)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "var(--border-subtle)";
            }}
          />
          <span
            style={{
              position: "absolute",
              bottom: 10,
              right: 16,
              fontSize: 12,
              fontFamily: "var(--font-mono)",
              color:
                charCount > maxChars * 0.9
                  ? "var(--error)"
                  : "var(--text-muted)",
            }}
          >
            {charCount}/{maxChars}
          </span>
        </div>

        <button
          type="submit"
          disabled={!prompt.trim() || loading}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "10px 24px",
            borderRadius: "var(--radius)",
            border: "none",
            backgroundColor:
              !prompt.trim() || loading
                ? "var(--bg-tertiary)"
                : "var(--accent)",
            color:
              !prompt.trim() || loading
                ? "var(--text-muted)"
                : "var(--bg-primary)",
            fontSize: 14,
            fontWeight: 600,
            fontFamily: "var(--font-sans)",
            cursor: !prompt.trim() || loading ? "not-allowed" : "pointer",
            transition: "background-color 200ms",
          }}
          onMouseEnter={(e) => {
            if (prompt.trim() && !loading)
              e.currentTarget.style.backgroundColor = "var(--accent-hover)";
          }}
          onMouseLeave={(e) => {
            if (prompt.trim() && !loading)
              e.currentTarget.style.backgroundColor = "var(--accent)";
          }}
        >
          {loading ? (
            <Loader2 size={16} className="spin" />
          ) : (
            <Send size={16} />
          )}
          {loading ? "Processing..." : "Send Request"}
        </button>
      </form>

      {/* Error */}
      {error && (
        <div
          style={{
            marginTop: 20,
            padding: 16,
            borderRadius: "var(--radius)",
            backgroundColor: "var(--error-muted)",
            border: "1px solid var(--error)",
            display: "flex",
            alignItems: "flex-start",
            gap: 10,
          }}
        >
          <AlertCircle
            size={18}
            color="var(--error)"
            style={{ flexShrink: 0, marginTop: 1 }}
          />
          <span style={{ color: "var(--error)", fontSize: 14 }}>{error}</span>
        </div>
      )}

      {/* Response */}
      {response?.data && (
        <div
          style={{
            marginTop: 20,
            borderRadius: "var(--radius-lg)",
            border: "1px solid var(--border-subtle)",
            overflow: "hidden",
          }}
        >
          {/* Response header */}
          <div
            style={{
              padding: "10px 16px",
              backgroundColor: "var(--bg-tertiary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 13,
              fontFamily: "var(--font-mono)",
            }}
          >
            <span style={{ color: "var(--accent)", fontWeight: 600 }}>
              200 OK
            </span>
            <span style={{ color: "var(--text-muted)" }}>
              {response.data.model} | {response.data.usage.input_tokens} in /{" "}
              {response.data.usage.output_tokens} out tokens
            </span>
          </div>

          {/* Response body */}
          <div
            style={{
              padding: 20,
              backgroundColor: "var(--bg-card)",
              whiteSpace: "pre-wrap",
              fontSize: 14,
              lineHeight: 1.75,
              color: "var(--text-secondary)",
            }}
          >
            {response.data.content}
          </div>
        </div>
      )}

      {/* Spinner animation */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin { animation: spin 1s linear infinite; }
      `}</style>
    </section>
  );
}
