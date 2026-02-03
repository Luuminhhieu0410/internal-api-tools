import Header from "./components/Header";
import EndpointCard from "./components/EndpointCard";
import Playground from "./components/Playground";
import { Heart } from "lucide-react";

export default function App() {
  return (
    <>
      <Header />

      <main
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          padding: "48px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 64,
          flex: 1,
        }}
      >
        {/* Hero */}
        <section>
          <h2
            style={{
              fontSize: 36,
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              marginBottom: 12,
            }}
          >
            API Documentation
          </h2>
          <p
            style={{
              fontSize: 16,
              color: "var(--text-secondary)",
              maxWidth: 600,
              lineHeight: 1.7,
            }}
          >
            A secure proxy to OpenAI's API with built-in rate limiting, input
            validation, and token caps. Your API key never leaves the server.
          </p>
        </section>

        {/* Endpoint Docs */}
        <EndpointCard />

        {/* Playground */}
        <Playground />
      </main>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid var(--border-subtle)",
          padding: "24px",
          textAlign: "center",
          fontSize: 13,
          color: "var(--text-muted)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
        }}
      >
        Built with <Heart size={14} color="var(--error)" /> using Express +
        React + TypeScript
      </footer>
    </>
  );
}
