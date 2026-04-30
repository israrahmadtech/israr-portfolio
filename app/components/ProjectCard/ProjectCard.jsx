"use client";

import React from "react";
import { cn } from "@/lib/utils.js";
import { IconArrowRight, IconX, IconBrandGithub, IconExternalLink, IconPlayerPlay } from "@tabler/icons-react";
import { HoverBorderGradient } from "../ProjectSection/hover-border-gradient";
import Image from "next/image";

/* ── Image Modal ─────────────────────────────────────────── */
const ImageModal = ({ src, alt, isOpen, onClose }) => {
  // Close on Escape key
  React.useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  // Prevent scroll when modal is open
  React.useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center p-4"
      style={{ animation: "modalBgIn 0.25s ease forwards" }}
      onClick={onClose}
    >
      {/* Blurred backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

      {/* Modal content */}
      <div
        className="relative z-10 max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl shadow-violet-900/40"
        style={{ animation: "modalIn 0.3s cubic-bezier(0.34,1.56,0.64,1) forwards" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 flex items-center justify-center w-9 h-9 rounded-full bg-black/60 hover:bg-violet-600 border border-white/10 hover:border-violet-500 text-white transition-all duration-200 backdrop-blur-sm group"
          aria-label="Close"
        >
          <IconX className="w-4 h-4 group-hover:rotate-90 transition-transform duration-200" />
        </button>

        {/* Image */}
        <div className="relative w-full" style={{ aspectRatio: "16/9" }}>
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 80vw"
            priority
          />
          {/* Subtle vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Caption bar */}
        <div className="bg-[#0a0611]/95 border-t border-violet-900/40 px-5 py-3 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
          <p className="text-sm text-violet-200 font-medium">{alt}</p>
        </div>
      </div>

      <style>{`
        @keyframes modalBgIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.88) translateY(16px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
};

/* ── Project Card ─────────────────────────────────────────── */
export const ProjectCard = ({ project, largeText = false }) => {
  const {
    title,
    description,
    image,
    tech = [],
    preview,
    github,
    video,
    className,
  } = project;

  const [showFullDesc, setShowFullDesc] = React.useState(false);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [imgHovered, setImgHovered] = React.useState(false);

  const MAX_CHARS = 110;
  const shortDesc = description.slice(0, MAX_CHARS);
  const isLong = description.length > MAX_CHARS;

  return (
    <>
      {/* ── Card ── */}
      <div
        className={cn(
          "group relative flex flex-col rounded-3xl overflow-hidden h-full",
          "bg-white dark:bg-[#0d0a17]",
          "border border-neutral-200 dark:border-violet-900/40",
          "shadow-[0_4px_24px_0_rgba(94,14,192,0.10)] dark:shadow-[0_4px_40px_0_rgba(94,14,192,0.22)]",
          "hover:shadow-[0_8px_40px_0_rgba(94,14,192,0.22)] dark:hover:shadow-[0_8px_56px_0_rgba(130,60,255,0.35)]",
          "transition-all duration-500 ease-out hover:-translate-y-1",
          className
        )}
      >
        {/* ── Glow ring on hover ── */}
        <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ boxShadow: "inset 0 0 0 1px rgba(139,92,246,0.35)" }}
        />

        {/* ── Image Section ── */}
        {image && (
          <div
            className="relative w-full overflow-hidden cursor-zoom-in flex-shrink-0"
            style={{ height: "200px" }}
            onMouseEnter={() => setImgHovered(true)}
            onMouseLeave={() => setImgHovered(false)}
            onClick={() => setModalOpen(true)}
          >
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out"
              style={{ transform: imgHovered ? "scale(1.06)" : "scale(1)" }}
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            {/* Click-to-expand hint */}
            <div
              className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
              style={{ opacity: imgHovered ? 1 : 0 }}
            >
              <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md text-white text-xs font-semibold px-4 py-2 rounded-full border border-white/20 shadow-lg">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
                </svg>
                Preview
              </div>
            </div>

            {/* Category badge (top-left) */}
            {project.category && (
              <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-widest bg-violet-600/90 text-white px-2.5 py-1 rounded-full backdrop-blur-sm border border-violet-400/30">
                {project.category}
              </span>
            )}
          </div>
        )}

        {/* ── Body ── */}
        <div className="flex flex-col flex-grow px-5 py-4 gap-3">

          {/* Title */}
          <a
            href={preview || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="group/title inline-flex items-center gap-1.5 w-fit"
          >
            <h3 className={`font-bold text-neutral-900 dark:text-white group-hover/title:text-violet-500 dark:group-hover/title:text-violet-400 transition-colors duration-200 leading-snug ${largeText ? "text-base" : "text-base"}`}>
              {title}
            </h3>
            <IconArrowRight className="w-3.5 h-3.5 text-violet-400 -rotate-45 opacity-0 -translate-x-1 group-hover/title:opacity-100 group-hover/title:translate-x-0 transition-all duration-300 flex-shrink-0" />
          </a>

          {/* Divider */}
          <div className="h-px w-full bg-gradient-to-r from-violet-500/30 via-violet-300/10 to-transparent" />

          {/* Description */}
          <p className={`leading-relaxed text-neutral-600 dark:text-violet-200/80 ${largeText ? "text-sm 2xl:text-lg" : "text-sm 2xl:text-base"}`}>
            {showFullDesc ? description : shortDesc}
            {isLong && !showFullDesc && "…"}
            {isLong && (
              <button
                onClick={() => setShowFullDesc(!showFullDesc)}
                className={`ml-1 text-violet-500 dark:text-violet-400 font-semibold hover:underline underline-offset-2 ${largeText ? "text-xs 2xl:text-base" : "text-xs 2xl:text-sm"}`}
              >
                {showFullDesc ? "less" : "more"}
              </button>
            )}
          </p>

          {/* Tech badges */}
          {tech.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-1">
              {tech.map((t) => (
                <span
                  key={t}
                  className={`${largeText ? "text-[11px] 2xl:text-base" : "text-[11px] 2xl:text-sm"} font-semibold px-2.5 py-0.5 rounded-full
                    bg-violet-100 dark:bg-violet-500/15
                    text-violet-700 dark:text-violet-300
                    border border-violet-200 dark:border-violet-700/40
                    tracking-wide`}
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2 mt-auto pt-3">
            {preview && (
              <a href={preview} target="_blank" rel="noopener noreferrer">
                <HoverBorderGradient
                  containerClassName="rounded-full"
                  className={`dark:bg-[#0d0a17] group/btn bg-white text-black dark:text-white flex items-center gap-1.5 px-4 py-1.5 font-semibold ${largeText ? "text-xs 2xl:text-base" : "text-xs 2xl:text-sm"}`}
                >
                  <IconExternalLink className="w-3.5 h-3.5 text-violet-400" />
                  <span>Preview</span>
                </HoverBorderGradient>
              </a>
            )}
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer">
                <HoverBorderGradient
                  containerClassName="rounded-full"
                  className={`dark:bg-[#0d0a17] group/btn bg-white text-black dark:text-white flex items-center gap-1.5 px-4 py-1.5 font-semibold ${largeText ? "text-xs 2xl:text-base" : "text-xs 2xl:text-sm"}`}
                >
                  <IconBrandGithub className="w-3.5 h-3.5 text-violet-400" />
                  <span>GitHub</span>
                </HoverBorderGradient>
              </a>
            )}
            {video && (
              <a href={video} target="_blank" rel="noopener noreferrer">
                <HoverBorderGradient
                  containerClassName="rounded-full"
                  className={`dark:bg-[#0d0a17] group/btn bg-white text-black dark:text-white flex items-center gap-1.5 px-4 py-1.5 font-semibold ${largeText ? "text-xs 2xl:text-base" : "text-xs 2xl:text-sm"}`}
                >
                  <IconPlayerPlay className="w-3.5 h-3.5 text-violet-400" />
                  <span>Demo</span>
                </HoverBorderGradient>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* ── Image Modal ── */}
      <ImageModal
        src={image}
        alt={title}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
};
