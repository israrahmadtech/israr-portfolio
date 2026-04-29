import { FocusCards } from "@/app/components/ProcessSection/focus-cards";
import { processCards } from "@/app/data/portfolio";

export function ProcessSectionV2() {
    return <>
        <section id='features' className='py-[6vw] lg:py-[3vw] w-full'>
            <h2 className='text-violet-500 font-semibold text-lg inline-block border-s-2 border-violet-500 ps-2 leading-6'>WORK PROCESS</h2>
            <p className="text-violet-400 dark:text-violet-300 mt-2 text-sm">
                A clear and structured approach I follow to turn ideas into reliable, scalable, and high-quality web applications.
            </p>
            <div className="mt-5">
                <FocusCards cards={processCards} />
            </div>
        </section>
    </>
}
