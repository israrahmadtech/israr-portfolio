"use client";;
import { useScroll, useTransform, motion } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

export const Timeline = ({
  data
}) => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="w-full font-sans md:px-10"
      ref={containerRef}>
      <div className="pt-20">
        <h2 className="text-lg md:text-4xl 2xl:text-5xl mb-4 text-black dark:text-white max-w-4xl">
          My Journey
        </h2>
        <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base 2xl:text-lg">
          Here’s a timeline of my journey as a web developer.
        </p>
      </div>
      <div ref={ref} className="relative pb-20">
        {data.map((item, index) => (
          <div key={item?.id + index} className="flex justify-start pt-10 md:pt-30 md:gap-10">
            <div
              className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-[180px] lg:max-w-sm md:w-full">
              <div
                className="h-6 sm:h-10 w-6 sm:w-10 absolute left-0 md:left-3 rounded-full bg-white dark:bg-black flex items-center justify-center">
                <div
                  className="h-4 w-4 rounded-full bg-neutral-200 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 p-2" />
              </div>
              <h3
                className="hidden md:block text-xl md:pl-20 md:text-5xl 2xl:text-6xl font-bold text-neutral-500 dark:text-neutral-500 ">
                {item.title}
              </h3>
            </div>

            <div className="relative pl-10 pr-4 md:pl-4 w-full">
              <h3
                className="md:hidden block text-2xl 2xl:text-4xl mb-4 text-left font-bold text-neutral-500 dark:text-neutral-500">
                {item.title}
              </h3>
              {item.content}
            </div>
          </div>
        ))}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-200 dark:via-neutral-700 to-transparent to-[99%]  [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] ">
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0  w-[2px] bg-gradient-to-t from-purple-500 via-blue-500 to-transparent from-[0%] via-[10%] rounded-full" />
        </div>
      </div>
    </div>
  );
};

const steps = [
  {
    side: "right",
    icon: <Search className="w-8 h-8" />,
    title: "Research",
    description: "Understanding your business goals, target audience, and market landscape.",
  },
  {
    side: "left",
    icon: <LayoutGrid className="w-8 h-8" />,
    title: "Wireframing",
    description: "Creating low-fidelity blueprints to establish structure and user flow.",
  },
  {
    side: "right",
    icon: <Palette className="w-8 h-8" />,
    title: "UI Design",
    description: "Crafting beautiful, branded interfaces with attention to every detail.",
  },
  {
    side: "left",
    icon: <Play className="w-8 h-8" />,
    title: "Prototyping",
    description: "Building interactive models to test usability and gather feedback.",
  },
  {
    side: "right",
    icon: <ShieldCheck className="w-8 h-8" />,
    title: "Testing",
    description: "Validating designs with real users to ensure optimal experience.",
  },
  {
    side: "left",
    icon: <FileCheck className="w-8 h-8" />,
    title: "Final Handoff",
    description: "Delivering production-ready assets with complete documentation.",
  },
];