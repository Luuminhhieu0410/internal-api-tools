import { Send, Shield, Clock, AlertTriangle } from "lucide-react";
import CodeBlock from "./CodeBlock";
import { MAX_OUTPUT_TOKENS, MAX_PROMPT_LENGTH } from '../../../backend/src/constants/openAI';
import { MAX_REQUESTS } from '../../../backend/src/constants/ratelimit';

const requestExample = `{
  "prompt": "Explain what a REST API is in 2 sentences."
}`;

const responseExample = `{
  "success": true,
  "data": {
    "content": "A REST API is an architectural style...",
    "model": "gpt-4o-mini",
    "usage": {
      "input_tokens": 14,
      "output_tokens": 58
    }
  }
}`;

const errorExample = `{
  "error": "Validation failed",
  "details": {
    "prompt": ["prompt cannot be empty"]
  }
}`;

const curlExample = `curl -X POST http://localhost:3001/api/ai \\
  -H "Content-Type: application/json" \\
  -d '{"prompt": "Hello, what can you do?"}'`;

interface InfoRowProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function InfoRow({ icon, label, value }: InfoRowProps) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 6,
          backgroundColor: "var(--bg-primary)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div>
        <div
          style={{
            fontSize: 12,
            color: "var(--text-muted)",
            fontFamily: "var(--font-mono)",
          }}
        >
          {label}
        </div>
        <div style={{ fontSize: 14, fontWeight: 500 }}>{value}</div>
      </div>
    </div>
  );
}

export default function EndpointCard() {
  return (
    <section>
      {/* Endpoint Title */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 24,
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            padding: "4px 10px",
            borderRadius: 6,
            fontSize: 13,
            fontWeight: 600,
            fontFamily: "var(--font-mono)",
            backgroundColor: "var(--accent-muted)",
            color: "var(--accent)",
          }}
        >
          POST
        </span>
        <code
          style={{
            fontSize: 18,
            fontWeight: 600,
            fontFamily: "var(--font-mono)",
          }}
        >
          /api/ai
        </code>
      </div>

      <p
        style={{
          color: "var(--text-secondary)",
          marginBottom: 32,
          maxWidth: 640,
          lineHeight: 1.7,
        }}
      >
        Send a text prompt and receive an AI-generated response. The request is
        proxied through the backend to keep API keys secure. Responses are
        capped at {MAX_OUTPUT_TOKENS} output tokens.
      </p>

      {/* Info Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 16,
          padding: 20,
          borderRadius: "var(--radius-lg)",
          backgroundColor: "var(--bg-card)",
          border: "1px solid var(--border-subtle)",
          marginBottom: 32,
        }}
      >
        <InfoRow
          icon={<Shield size={16} color="var(--accent)" />}
          label="Authentication"
          value="None required (proxied)"
        />
        <InfoRow
          icon={<Clock size={16} color="var(--warning)" />}
          label="Rate Limit"
          value={`${MAX_REQUESTS} requests / minute`}
        />
        <InfoRow
          icon={<Send size={16} color="var(--info)" />}
          label="Max Prompt"
          value={`${MAX_PROMPT_LENGTH} characters`}
        />
        <InfoRow
          icon={<AlertTriangle size={16} color="var(--warning)" />}
          label="Max Output"
          value={`${MAX_OUTPUT_TOKENS} tokens`}
        />
      </div>

      {/* Code Examples */}
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div>
          <h3
            style={{
              fontSize: 14,
              fontWeight: 600,
              marginBottom: 10,
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            cURL Example
          </h3>
          <CodeBlock code={curlExample} language="bash" />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: 24,
          }}
        >
          <div>
            <h3
              style={{
                fontSize: 14,
                fontWeight: 600,
                marginBottom: 10,
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Request Body
            </h3>
            <CodeBlock code={requestExample} />
          </div>
          <div>
            <h3
              style={{
                fontSize: 14,
                fontWeight: 600,
                marginBottom: 10,
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Response (200 OK)
            </h3>
            <CodeBlock code={responseExample} />
          </div>
        </div>

        <div>
          <h3
            style={{
              fontSize: 14,
              fontWeight: 600,
              marginBottom: 10,
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Error Response (400)
          </h3>
          <CodeBlock code={errorExample} />
        </div>
      </div>

      {/* Status Codes Table */}
      <div style={{ marginTop: 32 }}>
        <h3
          style={{
            fontSize: 14,
            fontWeight: 600,
            marginBottom: 12,
            color: "var(--text-muted)",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Status Codes
        </h3>
        <div
          style={{
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
            border: "1px solid var(--border-subtle)",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: 14,
              fontFamily: "var(--font-mono)",
            }}
          >
            <thead>
              <tr
                style={{
                  backgroundColor: "var(--bg-tertiary)",
                  textAlign: "left",
                }}
              >
                <th style={{ padding: "10px 16px", fontWeight: 600 }}>Code</th>
                <th style={{ padding: "10px 16px", fontWeight: 600 }}>
                  Meaning
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                { code: "200", label: "Success", color: "var(--accent)" },
                {
                  code: "400",
                  label: "Invalid request body",
                  color: "var(--warning)",
                },
                {
                  code: "429",
                  label: "Rate limit exceeded",
                  color: "var(--warning)",
                },
                {
                  code: "502",
                  label: "AI service error",
                  color: "var(--error)",
                },
                {
                  code: "503",
                  label: "AI service overloaded",
                  color: "var(--error)",
                },
              ].map((row) => (
                <tr
                  key={row.code}
                  style={{
                    borderTop: "1px solid var(--border-subtle)",
                    backgroundColor: "var(--bg-card)",
                  }}
                >
                  <td style={{ padding: "10px 16px" }}>
                    <span style={{ color: row.color, fontWeight: 600 }}>
                      {row.code}
                    </span>
                  </td>
                  <td
                    style={{
                      padding: "10px 16px",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {row.label}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
