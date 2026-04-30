import { featureHighlights } from "../../data/portfolio";
import { cn } from "@/lib/utils.js";

export default function FeatureSectionV2() {
  return (
    <div className="relative z-10 grid grid-cols-1 py-10 md:grid-cols-2 lg:grid-cols-4">
      {featureHighlights.map((feature, index) => (
        <Feature key={feature.title} {...feature} index={index} />
      ))}
    </div>
  );
}

function Feature({ title, description, icon, index }) {
  return (
    <div
      className={cn(
        "group/feature relative flex flex-col py-5 lg:border-r lg:py-10 dark:border-neutral-800",
        (index === 0 || index === 4) && "lg:border-l dark:border-neutral-800",
        index < 4 && "lg:border-b dark:border-neutral-800"
      )}
    >
      {index < 4 && (
        <div className="pointer-events-none absolute inset-0 h-full w-full bg-gradient-to-t from-violet-500 to-transparent opacity-0 transition duration-200 group-hover/feature:opacity-100 dark:from-violet-800" />
      )}
      {index >= 4 && (
        <div className="pointer-events-none absolute inset-0 h-full w-full bg-gradient-to-b from-violet-500 to-transparent opacity-0 transition duration-200 group-hover/feature:opacity-100 dark:from-violet-800" />
      )}
      <div className="relative z-10 mb-4 px-10 text-neutral-600 dark:text-neutral-400">
        {icon}
      </div>
      <div className="relative z-10 mb-2 px-10 text-lg font-bold">
        <div className="absolute inset-y-0 left-0 h-6 w-1 origin-center rounded-br-full rounded-tr-full bg-neutral-300 transition-all duration-200 group-hover/feature:h-8 group-hover/feature:bg-violet-500 dark:bg-neutral-700 dark:group-hover/feature:bg-violet-500" />
        <span className="inline-block text-neutral-800 transition duration-200 group-hover/feature:translate-x-2 dark:text-neutral-100">
          {title}
        </span>
      </div>
      <p className="relative z-10 max-w-xs px-10 text-sm 2xl:text-lg text-neutral-600 group-hover/feature:text-black dark:text-neutral-300">
        {description}
      </p>
    </div>
  );
}
