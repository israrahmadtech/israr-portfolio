"use client";
import { skillsProgress } from "@/app/data/portfolio.js";
import { motion } from "framer-motion";

export default function SkillsProgressV2() {
    return (
        <section className="mx-auto w-full">
            <div className="grid grid-cols-1 gap-x-10 gap-y-6 lg:grid-cols-2">
                {skillsProgress.map((skill, index) => (
                    <div
                        key={skill.name}
                        className="w-full space-y-2"
                    >
                        <div className="flex items-center justify-between text-sm 2xl:text-lg">
                            <div className="flex items-center gap-2">
                                <span className="font-medium text-zinc-800 dark:text-zinc-200">
                                    {skill.name}
                                </span>
                                {skill.note && (
                                    <span className="rounded-full bg-violet-500/20 px-2 py-0.5 text-xs 2xl:text-sm text-violet-400">
                                        {skill.note}
                                    </span>
                                )}
                            </div>
                            <span className="font-medium text-violet-400">
                                {skill.level}%
                            </span>
                        </div>

                        <div className="relative h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.level}%` }}
                                transition={{
                                    duration: 1.1,
                                    ease: "easeOut",
                                    delay: index * 0.08,
                                }}
                                viewport={{ once: true }}
                                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500"
                            />
                            <motion.div
                                initial={{ opacity: 0.4 }}
                                animate={{ opacity: [0.4, 0.7, 0.4] }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500/30 to-purple-500/30 blur-md"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
