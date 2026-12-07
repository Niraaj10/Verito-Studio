'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Anton } from 'next/font/google';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Sparkles, Zap, Compass, ShieldCheck } from 'lucide-react';
import FadeInSection from '@/components/ui/FadInSection';
import BlurText from '@/components/BlurText';
import Footer from '../comp/Footer';

const sans = Anton({
  subsets: ['latin'],
  weight: '400',
});

// --- Founders Data ---
const teamMembers = [
    {
      name: 'Pranay Sananse',
      role: 'Founder • Film, Content & Editing',
      specialty: 'Videography, Film Production, Content Creation & Editing',
      bio: 'Directs cinematic brand films, high-retention social content, and sharp visual edits crafted to capture attention and tell stories worth remembering.',
      initials: 'PS',
      cardGradient: 'from-purple-100 via-blue-100 to-orange-100',
    },
  {
    name: 'Niraj Alone',
    role: 'Co-Founder • Tech, UI/UX & Strategy',
    specialty: 'Technology, Software Dev, UI/UX & Brand Strategy',
    bio: 'Architects high-converting digital products, intuitive UI/UX systems, and scalable software that turn brand vision into measurable business growth.',
    initials: 'NA',
    cardGradient: 'from-orange-100 via-pink-100 to-purple-100',
  },
];

// --- 4-Step Approach ---
const approachSteps = [
  {
    step: '01',
    title: 'Understand',
    tag: 'Discovery',
    description:
      'Before creating anything, we take the time to understand your business, your audience, and your goals.',
    icon: Compass,
  },
  {
    step: '02',
    title: 'Strategize',
    tag: 'Roadmap',
    description:
      'We create a clear, actionable roadmap built around your goals aligning brand positioning, content, and technology.',
    icon: Sparkles,
  },
  {
    step: '03',
    title: 'Create',
    tag: 'Execution',
    description:
      'We bring ideas to life through purposeful design, cinematic video production, and modern web technology.',
    icon: Zap,
  },
  {
    step: '04',
    title: 'Grow',
    tag: 'Scale',
    description:
      'We continuously improve, adapt, and move forward creating lasting value for your business tomorrow.',
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  // Interactive highlight state matching PricingSection's hover pattern
  const [hoveredTeamIdx, setHoveredTeamIdx] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white text-gray-900 pt-24 md:pt-28 overflow-x-hidden">
      {/* Note: HeroHeader is already rendered globally in RootLayout (layout.tsx) */}

      {/* 1. HERO SECTION */}
      <FadeInSection>
        <section className="relative w-full bg-gradient-to-b from-white to-gray-50 py-16 md:py-24 px-6 flex flex-col items-center">
          <div className="relative text-center w-full max-w-4xl">
            {/* Decorative SVG accents matching Features & Pricing sections */}
            <Image
              src="/three.svg"
              alt="Decorative accent"
              width={100}
              height={100}
              className="absolute hidden md:block -top-6 rotate-[241deg] left-5 w-[90px] h-[50px] z-0 pointer-events-none select-none"
            />
            {/* <Image
              src="/line.svg"
              alt="Underline accent"
              width={300}
              height={100}
              className="absolute hidden md:block -bottom-8 right-12 w-[260px] h-[70px] z-0 pointer-events-none select-none"
            /> */}

            {/* <span className="inline-block text-xs font-medium uppercase tracking-widest text-gray-500 bg-gray-100 border border-gray-200 px-4 py-1.5 rounded-full mb-6">
              About Verito Studio
            </span> */}

            <h1 className={`${sans.className} relative z-10 text-3xl sm:text-5xl md:text-6xl text-gray-900 leading-tight mb-6`}>
              <BlurText
                text="We craft digital identities that refuse to blend in"
                delay={120}
                animateBy="words"
                direction="top"
                className="text-3xl sm:text-5xl md:text-6xl text-gray-900 items-center justify-center"
              />
            </h1>

            <p className="text-gray-600 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
              Verito Studio is a creative powerhouse uniting social media management, high-impact content creation, and custom web development under one roof.
            </p>

            {/* Micro-Social Proof Pill */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs md:text-sm text-gray-600">
              <span className="inline-flex items-center gap-2 bg-white border border-gray-200 shadow-sm px-4 py-2 rounded-full font-medium text-gray-800">
                <span className="w-2 h-2 rounded-full bg-[#012cfa] animate-pulse" />
                Join 20+ brands growing with Verito Studio
              </span>
              <span className="inline-flex items-center gap-2 bg-white border border-gray-200 shadow-sm px-4 py-2 rounded-full">
                Startups • SMBs • Personal Brands
              </span>
            </div>
          </div>

          {/* Dual Bento Showcase Row (Matching Pastel Gradient Frame Style No Image) */}
          <div className="relative flex flex-col lg:flex-row justify-center items-stretch gap-6 max-w-6xl w-full mt-14">
            {/* <Image
              src="/three.svg"
              alt="Decorative accent"
              width={100}
              height={100}
              className="absolute hidden lg:block -top-6 right-12 rotate-[248deg] w-[35px] h-[50px] z-20 pointer-events-none"
            /> */}

            {/* Left Bento Card: Great Work Starts With Understanding */}
            <div className="bg-gradient-to-tr from-orange-100 via-pink-100 to-purple-100 shadow-xl rounded-3xl p-2.5 w-full lg:w-7/12">
              <div className="bg-white rounded-2xl p-8 md:p-10 h-full flex flex-col justify-between min-h-[280px] sm:min-h-[360px]">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-orange-50 text-orange-600 border border-orange-100">
                    How We Start
                  </span>
                  <h2 className={`${sans.className} text-2xl md:text-4xl text-gray-900 mt-4 leading-snug`}>
                    We believe great work starts with understanding.
                  </h2>
                  <p className="text-gray-600 text-sm md:text-base mt-3 leading-relaxed">
                    Before creating anything, we take the time to understand your business, your audience, and your goalso every design, edit, and line of code moves with intention.
                  </p>
                </div>

                {/* 4-Step Pills inside the Left Bento Card */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-6 mt-6 border-t border-gray-100">
                  {approachSteps.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl bg-gray-50 border border-gray-100 p-3 text-left"
                    >
                      <span className="text-[11px] font-bold text-[#012cfa]">{item.step}</span>
                      <p className="text-sm font-bold text-gray-900 mt-0.5">{item.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Bento Card: Building, Not Just Creating */}
            <div className="bg-gradient-to-tr from-purple-100 via-blue-100 to-orange-100 shadow-xl rounded-3xl p-2.5 w-full lg:w-5/12">
              <div className="bg-white rounded-2xl p-8 md:p-10 h-full flex flex-col justify-between min-h-[280px] sm:min-h-[360px]">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-50 text-[#012cfa]">
                    Our Core Belief
                  </span>
                  <h2 className={`${sans.className} text-2xl md:text-3xl text-gray-900 mt-4 leading-snug`}>
                    We believe in building, not just creating.
                  </h2>
                  <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                    Trends come and go. But meaningful brands are built with purpose, consistency, and a clear visiocreating value today and tomorrow.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-6 mt-6 border-t border-gray-100">
                  <div>
                    <p className={`${sans.className} text-2xl md:text-3xl text-[#012cfa]`}>+200%</p>
                    <p className="text-xs text-gray-500 mt-0.5">Avg. Engagement</p>
                  </div>
                  <div>
                    <p className={`${sans.className} text-2xl md:text-3xl text-gray-900`}>3x</p>
                    <p className="text-xs text-gray-500 mt-0.5">Faster Sites</p>
                  </div>
                  <div>
                    <p className={`${sans.className} text-2xl md:text-3xl text-gray-900`}>20+</p>
                    <p className="text-xs text-gray-500 mt-0.5">Brands Built</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* 2. ORIGIN STORY & FOUNDER'S PERSPECTIVE */}
      <FadeInSection>
        <section className="py-20 md:py-28 px-6 bg-white">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: We Believe in Building, Not Just Creating */}
            <div className="lg:col-span-7 space-y-6">
              <div className="relative inline-block">
                <h2 className={`${sans.className} text-2xl md:text-4xl text-gray-900`}>
                  We believe in building, not just creating.
                </h2>
                <Image
                  src="/line.svg"
                  alt="Underline"
                  width={180}
                  height={40}
                  className="w-[160px] md:w-[220px] -mt-2 pointer-events-none select-none"
                />
              </div>

              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                Trends come and go. But meaningful brands are built with purpose, consistency, and a clear vision. We focus on creating work that doesn’t just look impressive today, but creates real value for your business tomorrow.
              </p>

              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                By uniting software engineering, UI/UX, brand strategy, and cinema-grade video production under one roof, Verito Studio turns your vision into an unmistakable digital presence.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Technology & Software Development',
                  'UI/UX & Conversion Brand Strategy',
                  'Videography & Film Production',
                  'High-Retention Content & Editing',
                ].map((item) => (
                  <div key={item} className="flex items-center text-sm text-gray-700 font-medium">
                    <Check size={18} className="mr-2 text-green-500 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Founder's Perspective Card (Matching Pricing Card Aesthetic) */}
            <div className="lg:col-span-5">
              <div className="border rounded-3xl shadow-lg p-8 bg-white">
                <div className="rounded-2xl p-6 mb-6 bg-gradient-to-tr from-[#012cfa] to-blue-400 text-white">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs px-3 py-1 rounded-full bg-white/20 text-white font-medium">
                      Our Philosophy
                    </span>
                    <span className="text-xs bg-yellow-300 text-gray-900 font-medium px-3 py-1 rounded-full">
                      Verito Ethos
                    </span>
                  </div>
                  <p className="text-lg md:text-xl font-medium leading-relaxed">
                    “Every client we’ve worked with helped shape what Verito Studio is today and their wins are ours too.”
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-gray-900 text-white flex items-center justify-center font-bold text-sm">
                      VS
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">Niraj Alone & Pranay Sananse</p>
                      <p className="text-xs text-gray-500">Co-Founders • Verito Studio</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* 3. OUR APPROACH GRID (Understand, Strategize, Create, Grow) */}
      <FadeInSection>
        <section className="py-20 md:py-24 px-6 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <h2 className={`${sans.className} text-2xl md:text-4xl text-gray-900 mb-3`}>
                Our approach is simple
              </h2>
              <p className="text-gray-600 text-sm md:text-base">
                Four focused steps from initial understanding to long-term brand momentum.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {approachSteps.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="bg-white border rounded-3xl p-8 shadow-sm hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-gray-50 to-gray-100 border flex items-center justify-center text-[#012cfa]">
                        <IconComponent size={22} />
                      </div>
                      <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-700 font-medium">
                        Step {item.step} • {item.tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* 4. FOUNDERS SECTION (2-Column Balanced Grid for Niraj & Pranay) */}
      <FadeInSection>
        <section className="py-20 md:py-28 px-6 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="relative text-center max-w-3xl mx-auto mb-14">
              {/* <Image
                src="/three.svg"
                alt="Accent"
                width={80}
                height={40}
                className="absolute hidden md:block -top-6 -right-12 -rotate-12 w-[70px] h-[40px] pointer-events-none"
              /> */}
              <h2 className={`${sans.className} text-2xl md:text-4xl text-gray-900 mb-3`}>
                Meet the founders
              </h2>
              <p className="text-gray-600 text-sm md:text-base">
                Combining technology, UI/UX, and brand strategy with cinema-grade film production and editing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {teamMembers.map((member, idx) => {
                const isHighlighted = hoveredTeamIdx === idx;
                return (
                  <div
                    key={member.name}
                    onMouseEnter={() => setHoveredTeamIdx(idx)}
                    onMouseLeave={() => setHoveredTeamIdx(0)}
                    className={`border rounded-3xl shadow-lg p-7 flex flex-col justify-between transition-all duration-300 ${
                      isHighlighted ? 'scale-[1.02] bg-white shadow-xl' : 'bg-white'
                    }`}
                  >
                    <div>
                      {/* Card Header matching PricingSection's rounded gradient banner */}
                      <div
                        className={`rounded-2xl p-6 mb-6 transition-all duration-300 ${
                          isHighlighted
                            ? 'bg-gradient-to-tr from-[#012cfa] to-blue-400 text-white'
                            : `bg-gradient-to-tr ${member.cardGradient} text-gray-900`
                        }`}
                      >
                        <div className="flex justify-between items-center mb-6">
                          <span
                            className={`text-xs px-3 py-1 rounded-full font-medium ${
                              isHighlighted
                                ? 'bg-white/20 text-white'
                                : 'bg-white/80 text-gray-800'
                            }`}
                          >
                            {member.initials === 'PS' ? 'Founder • Creative Producer' : 'Co-founder • CTO and Creative Strategist'}
                          </span>
                          <div
                            className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm ${
                              isHighlighted
                                ? 'bg-white text-[#012cfa]'
                                : 'bg-black text-white'
                            }`}
                          >
                            {member.initials}
                          </div>
                        </div>

                        <h3 className="text-2xl md:text-3xl font-bold">{member.name}</h3>
                        <p
                          className={`text-xs md:text-sm mt-1.5 font-medium ${
                            isHighlighted ? 'text-blue-100' : 'text-gray-800'
                          }`}
                        >
                          {member.specialty}
                        </p>
                      </div>

                      <p className="text-gray-600 text-sm leading-relaxed">
                        {member.bio}
                      </p>
                    </div>

                    <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                      <span>Verito Studio Leadership</span>
                      <span className="font-medium text-gray-900">Direct Collaboration</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* 5. CTA BANNER ("Have an Idea? Let's Make It Happen.") */}
      <FadeInSection>
        <section className="py-16 md:py-24 px-6 bg-gray-50">
          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-tr from-purple-100 via-blue-100 to-orange-100 p-2.5 rounded-3xl shadow-xl">
              <div className="bg-white rounded-2xl p-8 md:p-14 text-center flex flex-col items-center">
                <span className="text-xs font-medium bg-yellow-300 text-gray-900 px-3.5 py-1 rounded-full mb-5">
                  Have a project in mind? Let&apos;s talk.
                </span>

                <h2 className={`${sans.className} text-2xl sm:text-4xl md:text-5xl text-gray-900 max-w-2xl mb-4`}>
                  Have an Idea? Let&apos;s Make It Happen.
                </h2>

                <p className="text-gray-600 text-sm md:text-base max-w-xl mb-3 leading-relaxed">
                  Whether you&apos;re starting from scratch or ready to take your business to the next level, we&apos;re here to help you build something meaningful.
                </p>

                <p className="text-gray-900 font-semibold text-sm md:text-base mb-8">
                  Let&apos;s create something worth remembering.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                  <Link
                    href="https://cal.com/verito-studio"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-black text-white font-medium text-sm shadow-md hover:bg-gray-800 hover:shadow-xl transition-all duration-300 inline-flex items-center justify-center gap-2"
                  >
                    <span>Let&apos;s Talk Free Strategy Call</span>
                    <ArrowUpRight size={18} />
                  </Link>

                  <Link
                    href="/#projects"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gray-100 text-gray-900 font-medium text-sm hover:bg-gray-200 transition-all duration-300"
                  >
                    View Our Work
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Shared Site Footer */}
      <Footer />
    </div>
  );
}