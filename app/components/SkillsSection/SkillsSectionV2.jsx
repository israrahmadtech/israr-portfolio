import { BentoGrid, BentoGridItem } from "@/app/components/SkillsSection/bento-grid";
import { skillCards } from "@/app/data/portfolio.js";
import SkillsProgressV2 from "../SkillsProgress/SkillsProgressV2";

export function SkillsSectionV2() {
    return (
        <section id='skills-section' className='py-[6vw] md:py-[3vw] w-full'>
            <h2 className='text-violet-500 font-semibold text-lg 2xl:text-2xl inline-block border-s-2 border-violet-500 ps-2 leading-6'>SKILLS</h2>
            <p className="text-violet-400 dark:text-violet-300 mt-2 text-sm 2xl:text-lg">
                Frontend strength, practical full stack growth, and product-oriented skills shaped around modern dashboards, business websites, and scalable UI systems.
            </p>
            <div className="pt-[6vw] sm:pt-[2vw]">
                <SkillsProgressV2 />
            </div>
            <div className="pt-[8vw] sm:pt-[3vw]">
                <BentoGrid className="">
                    {skillCards.map((item, i) => (
                        <BentoGridItem
                            key={i}
                            title={item.title}
                            description={item.description}
                            header={item.header}
                            icon={item.icon}
                            className={i === 3 || i === 6 ? "md:col-span-2" : ""}
                        />
                    ))}
                </BentoGrid>
            </div>
        </section>
    );
}
