"use client";

import { useState } from "react";
import Image from "next/image";
import { IconDownload, IconFileText, IconCertificate, IconExternalLink } from "@tabler/icons-react";

export default function DocsPage() {
  const [activeTab, setActiveTab] = useState("resume"); // "resume" | "certificate"

  return (
    <div
      id="docs"
      className="w-full py-16 px-4 sm:px-8 flex flex-col items-center gap-6 min-h-[70vh]"
    >
      <div className="text-center space-y-2 max-w-3xl">
        <h1 className="text-3xl md:text-4xl 2xl:text-5xl font-bold text-zinc-900 dark:text-white">
          My{" "}
          <span className="relative inline-block text-violet-500">
            Documents & Certificates
            <span className="absolute left-0 -bottom-1 w-full h-[3px] bg-violet-500/40 rounded-full" />
          </span>
        </h1>
        <p className="text-zinc-600 dark:text-violet-300 text-sm md:text-base 2xl:text-lg">
          Explore my updated professional resume and official SMIT Peshawar Web Development Certificate.
        </p>
      </div>

      {/* Tab Switcher Buttons */}
      <div className="flex items-center gap-3 p-1.5 bg-zinc-200 dark:bg-zinc-800/80 rounded-2xl border border-violet-500/20 shadow-md">
        <button
          type="button"
          aria-pressed={activeTab === "resume"}
          onClick={() => setActiveTab("resume")}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium text-sm sm:text-base transition-all duration-300 ${
            activeTab === "resume"
              ? "bg-violet-600 text-white shadow-lg shadow-violet-600/40"
              : "text-zinc-700 dark:text-zinc-300 hover:text-violet-500"
          }`}
        >
          <IconFileText className="w-5 h-5" />
          <span>Resume</span>
        </button>

        <button
          type="button"
          aria-pressed={activeTab === "certificate"}
          onClick={() => setActiveTab("certificate")}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium text-sm sm:text-base transition-all duration-300 ${
            activeTab === "certificate"
              ? "bg-violet-600 text-white shadow-lg shadow-violet-600/40"
              : "text-zinc-700 dark:text-zinc-300 hover:text-violet-500"
          }`}
        >
          <IconCertificate className="w-5 h-5" />
          <span>SMIT Web Certificate</span>
        </button>
      </div>

      {/* Action Download Buttons */}
      {activeTab === "resume" ? (
        <a
          href="/IsrarAhmadResume.pdf"
          download="IsrarAhmadResume.pdf"
          className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold rounded-xl border border-violet-500/40
                    px-6 py-3 text-violet-600 dark:text-white bg-violet-500/10 hover:bg-violet-500/20 transition shadow-md"
        >
          <IconDownload className="w-5 h-5 text-violet-500" />
          <span>Download Resume (PDF)</span>
        </a>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/web-certificate.jpeg"
            download="IsrarAhmad_SMIT_Certificate.jpeg"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold rounded-xl border border-violet-500/40
                      px-6 py-3 text-violet-600 dark:text-white bg-violet-500/10 hover:bg-violet-500/20 transition shadow-md"
          >
            <IconDownload className="w-5 h-5 text-violet-500" />
            <span>Download Certificate (Image)</span>
          </a>

          <a
            href="/web-certificate.jpeg"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold rounded-xl border border-zinc-400/40
                      px-5 py-3 text-zinc-700 dark:text-zinc-200 bg-zinc-100 dark:bg-zinc-800 transition"
          >
            <IconExternalLink className="w-5 h-5" />
            <span>Open High Res Image</span>
          </a>
        </div>
      )}

      {/* Document Viewer Container */}
      <div className="w-full flex justify-center mt-4">
        {activeTab === "resume" ? (
          <div className="w-full flex justify-center">
            <Image
              src="/IsrarAhmadResumeImage.jpg"
              alt="Israr Ahmad Resume"
              width={1275}
              height={1650}
              sizes="(max-width: 1024px) 95vw, 70vw"
              className="bg-white w-[95%] lg:w-[70%] h-auto border border-zinc-200 dark:border-zinc-800 shadow-2xl"
              priority
            />
          </div>
        ) : (
          <div className="w-full flex flex-col items-center gap-4">
            <div className="w-[95%] lg:w-[75%] bg-white overflow-hidden">
              <Image
                src="/web-certificate.jpeg"
                alt="SMIT Web Certificate - Israr Ahmad"
                width={3648}
                height={2624}
                sizes="(max-width: 1024px) 95vw, 75vw"
                className="w-full h-auto object-contain"
                priority
              />
            </div>
            <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
              Certified Web Developer &bull; Saylani Mass IT Training (SMIT Peshawar)
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
