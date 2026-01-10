'use client'

import Image from "next/image";
import { Anton } from "next/font/google";
import CuratedContentSection from "./ContentSection";
import BlurText from "@/components/BlurText";
import { Timeline } from "@/components/ui/timeline";

const sans = Anton({
    subsets: ['latin'],
    weight: '400',
});

export const data = [
    {
        title: "Hotel Indra & Biryani and Tandoori",
        content: (
            <div>
                <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-lg font-normal mb-8">
                    Pune-based local restaurant known for its signature biryani and smoky
                    tandoori dishes.
                </p>

                <div className="grid">
                    <Image
                        src="https://res.cloudinary.com/diff4mm8y/image/upload/v1763020670/White_and_Black_Simple_Modern_Minimalist_Fashion_Lookbook_Photo_Collage_Presentation_8_a2puac.png"
                        alt="Hotel Indra project"
                        width={500}
                        height={500}
                        className="rounded-lg object-cover h-40 md:h-60 lg:h-[500px] w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
                    />
                </div>
            </div>
        ),
    },

    {
        title: "Shree Goud Dry Fruits",
        content: (
            <div>
                <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-lg font-normal mb-8">
                    Store for premium dry fruits and nuts. We helped them build a strong
                    social media presence.
                </p>

                <div className="grid">
                    <Image
                        src="https://res.cloudinary.com/diff4mm8y/image/upload/v1763020669/White_and_Black_Simple_Modern_Minimalist_Fashion_Lookbook_Photo_Collage_Presentation_7_ygtbno.png"
                        alt="Shree Goud Dry Fruits project"
                        width={500}
                        height={500}
                        className="rounded-lg object-cover h-40 md:h-60 lg:h-[500px] w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
                    />
                </div>
            </div>
        ),
    },

    {
        title: "Definite.im",
        content: (
            <div>
                <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-lg font-normal mb-8">
                    This website leverages AI to help individuals with their job search and career development, focusing on optimizing resume and crafting compelling cover letters and many more.
                </p>

                <div className="grid">
                    <Image
                        src="https://res.cloudinary.com/diff4mm8y/image/upload/v1763020659/Aesthetic_Simple_Interior_Design_Business_Presentation_2_w2uspc.png"
                        alt="Definite.im project"
                        width={500}
                        height={500}
                        className="rounded-lg object-cover h-40 md:h-60 lg:h-[500px] w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
                    />
                </div>
            </div>
        ),
    },

    {
        title: "AgenticWeb.io",
        content: (
            <div>
                <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-lg font-normal mb-8">
                    This webiste, AgenticWeb.io, offers a suite of AI-powered solutions designed to transform how businesses operate and engage with customers across various industries.
                </p>

                <div className="grid">
                    <Image
                        src="https://res.cloudinary.com/diff4mm8y/image/upload/v1763020659/Aesthetic_Simple_Interior_Design_Business_Presentation_1_gvoewj.png"
                        alt="AgenticWeb.io project"
                        width={500}
                        height={500}
                        className="rounded-lg object-cover h-40 md:h-60 lg:h-[500px] w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
                    />
                </div>
            </div>
        ),
    },
];


export default function Projects() {
    return (
        // <FadeInSection>
        <section className="px-2 md:px-12 lg:px-20 md:py-20 bg-white">
            {/* <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">
                        Portfolio
                    </p> */}



            {/* Project Card */}
            <div className="rounded-2xl m-0 mt-2 md:mt-10 w-fit mx-auto overflow-hidden">
                <Timeline data={data} />
            </div>

            <div className="">
                <CuratedContentSection />
            </div>

            {/* </FadeInSection > */}
        </section>

        // <section>
        //     <Timeline />
        // </section>
    );
}
