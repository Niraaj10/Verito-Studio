"use client";
import {
  useMotionValueEvent,
  useScroll,
  useTransform,
  motion,
} from "framer-motion";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import BlurText from "../BlurText";
import { Anton } from "next/font/google";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

const sans = Anton({
  subsets: ['latin'],
  weight: '400',
});

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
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
      className="w-full bg-white dark:bg-neutral-950 font-sans md:px-10"
      ref={containerRef}
    >
        <div className="relative text-center max-w-3xl mx-auto flex flex-col justify-center items-center">
                {/* <Image
                    src="/largeline.svg"
                    alt="Automated Templates"
                    width={100}
                    height={100}
                    //   h-108 w-85
                    className="absolute md:hidden bottom-3 right-6 w-[200px] md:w-[500px] h-[100px] z-0"
                /> */}
                <Image
                    src="/largeline.svg"
                    alt="Automated Templates"
                    width={100}
                    height={100}
                    //   h-108 w-85
                    className="absolute hidden md:block bottom-3 right-24 md:-top-5 md:right-0 w-[200px] md:w-[500px] h-[100px] z-0"
                />
                <h2 className={`${sans.className} px-7 md:px-0 text-2xl md:text-4xl font-bold text-gray-900 mb-4`}>

                    <BlurText
                        text=" Our creative journey through client success"
                        delay={150}
                        animateBy="words"
                        direction="top"
                        // onAnimationComplete={handleAnimationComplete}
                        className="text-2xl md:text-4xl text-gray-900 items-center justify-center"
                    />
                </h2>

                {/* <h2 className={`${sans.className} relative text-2xl md:text-4xl font-bold text-gray-900 mb-4`}>
                    <span className="relative flex flex-col md:flex-row justify-center items-center">
                        <BlurText
                            text="Our creative journey through"
                            delay={150}
                            animateBy="words"
                            direction="top"
                            className="text-2xl md:text-4xl text-gray-900 text-center md:ml-28 md:w-[425px]"
                        />
                        <span className="relative flex w-fit justify-center items-center ">
                            <BlurText
                                text="client success"
                                delay={150}
                                animateBy="words"
                                direction="top"
                                className="text-2xl md:text-4xl w-[300px] relative z-1 text-gray-900"
                            />
                            <Image
                                src="/largeline.svg"
                                alt="Decor"
                                width={130}
                                height={40}
                                className="absolute left-1/2 -translate-x-1/2 md:right-10 bottom-0 md:-bottom-1 w-[210px] md:w-[320px] z-0 pointer-events-none select-none"
                            />
                        </span>
                    </span>
                </h2> */}

                <p className="text-gray-600 px-7 md:px-0 text-sm md:text-base">
                    Transformative digital solutions that drive real business growth
                </p>
            </div>

      <div ref={ref} className="relative max-w-7xl mx-auto pb-20">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-10 md:pt-40 md:gap-10"
          >
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
              <div className="h-10 absolute left-3 md:left-3 w-10 rounded-full bg-white dark:bg-black flex items-center justify-center">
                <div className="h-4 w-4 rounded-full bg-neutral-200 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 p-2" />
              </div>
              <h3 className={`${sans.className} hidden md:block text-xl md:pl-20 md:text-3xl font-bold text-black `}>
                {item.title}
              </h3>
            </div>

            <div className="relative pl-20 pr-4 md:pl-4 w-full">
              <h3 className={`${sans.className} md:hidden block text-xl mb-4 text-left font-bold text-black `}>
                {item.title}
              </h3>
              {item.content}{" "}
            </div>
          </div>
        ))}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-200 dark:via-neutral-700 to-transparent to-[99%]  [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] "
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0  w-[2px] bg-gradient-to-t from-purple-500 via-blue-500 to-transparent from-[0%] via-[10%] rounded-full"
          />
        </div>
      </div>
    </div>
  );
};
