import { HoverEffect } from "@/app/components/TechStackSection/card-hover-effect";
import { techStackItems } from "@/app/data/portfolio";

export function TechStackSectionV2() {
    return (
        <section id="tech-stack-section" className="py-[6vw] lg:py-[3vw]">
            <h2 className='text-violet-500 font-semibold text-lg inline-block border-s-2 border-violet-500 ps-2 leading-6'>TECH STACK</h2>
            <p className="text-violet-400 dark:text-violet-300 mt-2 text-sm">
                Current stack across frontend delivery, backend growth, admin systems, realtime features, and production deployment.
            </p>
            <div className="">
                <HoverEffect items={techStackItems} />
            </div>
        </section>
    );
}
