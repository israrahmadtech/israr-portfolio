"use client";

import { cn } from "@/lib/utils.js";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { FaUser } from "react-icons/fa";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";

gsap.registerPlugin(Draggable, InertiaPlugin);

export const MovingCardsSlider = ({ items, className }) => {
  const sliderRef = useRef(null);

  useEffect(() => {
    if (!sliderRef.current) return;

    const el = sliderRef.current;

    Draggable.create(el, {
      type: "x",
      inertia: true,
      edgeResistance: 0.85,
      bounds: {
        minX: -(el.scrollWidth - el.clientWidth),
        maxX: 0
      },
      onDrag() {
        gsap.set(el, { x: this.x });
      },
      onThrowUpdate() {
        gsap.set(el, { x: this.x });
      }
    });

  }, []);

  return (
    <div className="w-full overflow-hidden">
      <div
        ref={sliderRef}
        className={cn(
          "flex gap-4 py-6 cursor-grab active:cursor-grabbing",
          className
        )}
      >
        {items.map((item, idx) => (
          <div
            key={item?.name + idx}
            className="shrink-0 w-[320px] sm:w-[380px] md:w-[420px] px-6 py-6 rounded-2xl bg-gradient-to-br from-violet-500/20 to-transparent border border-violet-500/30 backdrop-blur-sm"
          >
            <blockquote className="flex flex-col h-full">
              <span className="text-sm leading-[1.6] text-neutral-800 dark:text-gray-100">
                {item?.quote}
              </span>

              <div className="mt-auto pt-6 flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-semibold text-violet-400">
                    {item?.name}
                  </span>
                  <span className="text-sm text-neutral-500 dark:text-gray-400">
                    {item?.title}
                  </span>
                </div>

                <div className="relative h-12 w-12 rounded-full border border-white/10 overflow-hidden flex items-center justify-center bg-violet-500/10">
                  {item?.image ? (
                    <Image src={item.image} alt={item.name || "User"} fill className="object-cover" />
                  ) : (
                    <FaUser className="text-white/70 w-5 h-5" />
                  )}
                </div>
              </div>
            </blockquote>
          </div>
        ))}
      </div>
    </div>
  );
};