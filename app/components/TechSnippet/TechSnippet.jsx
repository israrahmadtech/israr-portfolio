"use client";
import { CodeBlock } from "@/app/components/TechSnippet/code-block";
import { useState, useEffect, useRef } from "react";

/* ── Tab icons (inline SVGs, no extra deps) ── */
const Icons = {
  react: (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="#61DAFB">
      <circle cx="12" cy="12" r="2.05" />
      <g stroke="#61DAFB" strokeWidth="1.2" fill="none">
        <ellipse rx="10" ry="4" cx="12" cy="12" />
        <ellipse rx="10" ry="4" cx="12" cy="12" transform="rotate(60 12 12)" />
        <ellipse rx="10" ry="4" cx="12" cy="12" transform="rotate(120 12 12)" />
      </g>
    </svg>
  ),
  next: (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="white">
      <path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 1-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 0 0-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.25 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 0 0-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 0 1-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 0 1-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 0 1 .174-.143c.096-.047.134-.052.54-.052.479 0 .558.019.683.155a466.83 466.83 0 0 1 2.895 4.361c1.558 2.362 3.687 5.587 4.734 7.171l1.9 2.878.096-.063a12.317 12.317 0 0 0 2.465-2.163 11.944 11.944 0 0 0 2.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.859-8.292-8.208-9.695a12.597 12.597 0 0 0-2.499-.523A33.119 33.119 0 0 0 11.572 0z" />
    </svg>
  ),
  backend: (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="#68A063">
      <path d="M11.998 24c-.321 0-.641-.084-.924-.247l-2.937-1.737c-.438-.245-.225-.332-.079-.383.585-.203.703-.249 1.326-.603.065-.037.151-.023.218.017l2.256 1.339c.082.045.198.045.275 0l8.795-5.076c.082-.047.134-.141.134-.238V6.921c0-.099-.053-.19-.137-.24l-8.791-5.072c-.081-.047-.189-.047-.271 0L3.065 6.68c-.084.05-.139.142-.139.241v10.15c0 .097.055.189.139.235l2.409 1.392c1.307.654 2.108-.116 2.108-.891V7.23c0-.142.114-.253.256-.253h1.115c.139 0 .255.111.255.253v11.178c0 1.742-.95 2.745-2.604 2.745-.508 0-.909 0-2.026-.551L2.28 19.218A1.852 1.852 0 0 1 1.332 17.6V7.451c0-.664.354-1.282.924-1.618L11.05.755a1.916 1.916 0 0 1 1.852 0l8.794 5.078c.570.336.924.954.924 1.618V17.6c0 .663-.354 1.282-.924 1.618L12.922 23.753c-.283.163-.603.247-.924.247z" />
    </svg>
  ),
  database: (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="#47A248">
      <path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0 1 11.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.65-.192.021.118.006.535-.004.82-.003.162-.004.343.002.519 0 .033.013.065.038.09.025.025.058.039.093.039l.003-.001.003-.001a.098.098 0 0 0 .091-.124 11.02 11.02 0 0 1-.093-1.767c0-.154.016-.297.043-.44.134-.697.482-1.327.938-1.853 1.08-1.253 1.683-2.845 1.676-4.483-.001-.36-.034-.714-.092-1.062" />
    </svg>
  ),
  workflow: (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="#a78bfa" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
      <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
    </svg>
  ),
};

const FILE_LABELS = {
  react:    "Counter.tsx",
  next:     "layout.tsx",
  backend:  "server.js",
  database: "connectDB.js",
  workflow: "workflow.md",
};

const LANG_COLORS = {
  jsx: "#61DAFB", tsx: "#3178C6", js: "#F7DF1E", text: "#a78bfa",
};

const snippets = {
  react: {
    name: "React",
    language: "jsx",
    code: `import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-6 flex flex-col items-center gap-4">
      <h1 className="text-2xl font-semibold">{count}</h1>
      <button
        onClick={() => setCount(count + 1)}
        className="px-4 py-2 bg-violet-500 text-white rounded-lg"
      >
        Increment
      </button>
    </div>
  );
}`,
  },
  next: {
    name: "Next.js",
    language: "tsx",
    code: `import { ReactNode } from "react";
import Sidebar from "@/components/layout/Sidebar";

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 p-6">
          {children}
        </main>
      </body>
    </html>
  );
}`,
  },
  backend: {
    name: "Backend",
    language: "js",
    code: `import express from "express";

const app = express();
app.use(express.json());

app.get("/api/users", (req, res) => {
  res.json({ success: true, users: [] });
});

app.listen(5000, () => {
  console.log("Server running on :5000");
});`,
  },
  database: {
    name: "MongoDB",
    language: "js",
    code: `import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected ✓");
  } catch (err) {
    console.error("Connection failed:", err);
    process.exit(1);
  }
};

export default connectDB;`,
  },
  workflow: {
    name: "Workflow",
    language: "text",
    code: `▸ Design scalable UI in Figma
▸ Build modular components
  → React + Tailwind CSS
▸ Create REST APIs
  → Node.js & Express
▸ Manage data with MongoDB
▸ Handle state smartly
  → Redux / React Query
▸ Auth & route protection
▸ Deploy on Vercel / server
▸ Monitor, optimize & scale`,
  },
};

/* ── Main Component ── */
export default function TechSnippet() {
  const [active, setActive]     = useState("next");
  const [fading, setFading]     = useState(false);
  const [copied, setCopied]     = useState(false);
  const [lineCount, setLineCount] = useState(0);
  const pendingTab              = useRef(null);

  const activeSnippet = snippets[active];

  /* Count lines on tab change */
  useEffect(() => {
    setLineCount(activeSnippet.code.split("\n").length);
  }, [active]);

  /* Smooth tab switch with fade */
  const switchTab = (key) => {
    if (key === active) return;
    pendingTab.current = key;
    setFading(true);
    setTimeout(() => {
      setActive(pendingTab.current);
      setFading(false);
    }, 160);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(activeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-[27.5rem] mx-auto select-none flex flex-col" style={{ filter: "drop-shadow(0 0 48px rgba(139,92,246,0.25))" }}>

      {/* ── Window Chrome ── */}
      <div className="flex items-center justify-between px-4 py-2.5 rounded-t-2xl bg-[#0e0b1a] border border-white/8 border-b-0">
        {/* Traffic lights */}
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57] shadow-[0_0_6px_#ff5f57aa]" />
          <span className="w-3 h-3 rounded-full bg-[#febc2e] shadow-[0_0_6px_#febc2eaa]" />
          <span className="w-3 h-3 rounded-full bg-[#28c840] shadow-[0_0_6px_#28c840aa]" />
        </div>

        {/* File path pill */}
        <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/5 border border-white/8 text-[11px] text-gray-400 font-mono">
          <svg className="w-3 h-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7h18M3 12h18M3 17h18" />
          </svg>
          <span>{FILE_LABELS[active]}</span>
        </div>

        {/* Copy button */}
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-lg transition-all duration-200 border"
          style={{
            background: copied ? "rgba(139,92,246,0.2)" : "rgba(255,255,255,0.04)",
            borderColor: copied ? "rgba(139,92,246,0.5)" : "rgba(255,255,255,0.08)",
            color: copied ? "#a78bfa" : "#6b7280",
          }}
        >
          {copied ? (
            <><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg> Copied</>
          ) : (
            <><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg> Copy</>
          )}
        </button>
      </div>

      {/* ── Tabs ── */}
      <div className="flex w-full bg-[#080612] border-x border-white/8 overflow-x-auto scrollbar-none">
        {Object.entries(snippets).map(([key, item]) => {
          const isActive = active === key;
          return (
            <button
              key={key}
              onClick={() => switchTab(key)}
              className="relative flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium transition-all duration-200 whitespace-nowrap flex-shrink-0 border-r border-white/5 last:border-r-0"
              style={{
                color: isActive ? "#c4b5fd" : "#6b7280",
                background: isActive ? "rgba(139,92,246,0.1)" : "transparent",
              }}
            >
              {Icons[key]}
              <span>{item.name}</span>
              {/* Active underline */}
              {isActive && (
                <span
                  className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
                  style={{ background: "linear-gradient(90deg, #7c3aed, #a78bfa)" }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* ── Code Area ── */}
      <div
        className="relative bg-[#080612] border-x border-white/8 overflow-hidden"
        style={{
          minHeight: "260px",
          transition: "opacity 0.16s ease",
          opacity: fading ? 0 : 1,
        }}
      >
        {/* Subtle scanline overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 4px)",
          }}
        />
        {/* Violet glow (top-right) */}
        <div
          className="pointer-events-none absolute -top-8 -right-8 w-40 h-40 rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, #7c3aed, transparent 70%)" }}
        />

        <CodeBlock language={activeSnippet.language} code={activeSnippet.code} />
      </div>

      {/* ── Status Bar ── */}
      <div className="flex items-center justify-between px-4 py-2 rounded-b-2xl bg-[#0e0b1a] border border-white/8 border-t border-t-white/6">
        {/* Left: branch + encoding */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-[11px] text-gray-500">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>main</span>
          </div>
          <span className="text-[11px] text-gray-600">UTF-8</span>
        </div>

        {/* Right: lang badge + line count */}
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-gray-500">Ln {lineCount}</span>
          <span
            className="text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider border"
            style={{
              color: LANG_COLORS[activeSnippet.language] ?? "#a78bfa",
              borderColor: (LANG_COLORS[activeSnippet.language] ?? "#a78bfa") + "44",
              background: (LANG_COLORS[activeSnippet.language] ?? "#a78bfa") + "18",
            }}
          >
            {activeSnippet.language}
          </span>
        </div>
      </div>
    </div>
  );
}