// I'll merge your simple TechSnippet with the advanced CodeBlock
// Minimal clean version wired together.

"use client";
import { CodeBlock } from "@/app/components/TechSnippet/code-block";
import { useState } from "react";

export default function TechSnippet() {
  const [active, setActive] = useState("next");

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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 p-6">{children}</main>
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

app.listen(5000, () => console.log("Server running"));`,
    },

    database: {
      name: "MongoDB",
      language: "js",
      code: `import mongoose from "mongoose";

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB Connected");
};

export default connectDB;`,
    },

    workflow: {
      name: "Workflow",
      language: "text",
      code: `Design scalable UI in Figma
Build modular components (React + Tailwind)
Create APIs with Node.js & Express
Manage data using MongoDB
Handle state with Redux / React Query
Secure routes & authentication
Deploy on Vercel / server
Monitor, optimize & scale`,
    },
  };

  const activeSnippet = snippets[active];

  return (
    <div className="w-full max-w-md min-h-130 mx-auto bg-black dark:bg-[#01000394] border border-white/10 rounded-xl p-0 select-none shadow-[0_0_70px_10px_rgba(139,92,246,0.2)] overflow-hidden flex flex-col">

      {/* Tabs */}
      <div className="border-b border-white/10 flex w-full">
        {Object.entries(snippets).map(([key, item]) => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={`font-semibold flex-1 text-center py-3 text-sm transition border-r border-white/5 last:border-r-0
            ${active === key ? "text-violet-400 bg-[#33007249]" : "text-gray-400 hover:text-white"}`}
          >
            {item.name}
          </button>
        ))}
      </div>

      {/* Code */}
      <CodeBlock
        language={activeSnippet.language}
        code={activeSnippet.code}
      />

      {/* Footer */}
      <div className="mt-auto border-t border-white/10 px-5 py-3 pt-1 text-sm text-gray-400 flex justify-between items-center">
        <span>Documentation →</span>
        <button
          onClick={() => navigator.clipboard.writeText(activeSnippet.code)}
          className="text-gray-500 hover:text-white transition"
        >
          ⧉
        </button>
      </div>
    </div>
  );
}