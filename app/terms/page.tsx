'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Anton } from 'next/font/google';
import { ArrowUpRight, FileText, ShieldAlert, Scale, CreditCard, Sparkles } from 'lucide-react';
import Footer from '../comp/Footer';

const sans = Anton({
  subsets: ['latin'],
  weight: '400',
});

const termsSections = [
  {
    id: '01',
    title: 'Acceptance of Terms',
    tag: 'Agreement',
    icon: FileText,
    content: [
      'By accessing or using the Verito Studio website (veritostudio.com) or engaging our agency for social media management, content creation, videography, or website development services, you agree to be bound by these Terms and Conditions.',
      'If you are entering into these terms on behalf of a company or other legal entity, you represent that you have the authority to bind such entity to these terms.',
    ],
  },
  {
    id: '02',
    title: 'Scope of Services',
    tag: 'Deliverables',
    icon: Sparkles,
    content: [
      'Verito Studio provides digital branding, UI/UX design, web development, social media management, film production, and video editing services as outlined in your mutually signed Statement of Work (SOW) or service agreement.',
      'Any features, pages, edits, or deliverables outside the agreed SOW will be scoped separately and billed upon mutual written approval.',
    ],
  },
  {
    id: '03',
    title: 'Client Responsibilities & Approvals',
    tag: 'Collaboration',
    icon: ShieldAlert,
    content: [
      'Timely delivery depends on clear communication. You agree to provide necessary brand assets, credentials, feedback, and approvals within agreed project timelines.',
      'Delays in client feedback or asset delivery may result in corresponding adjustments to project milestones and launch dates.',
    ],
  },
  {
    id: '04',
    title: 'Payments, Retainers & Refunds',
    tag: 'Billing',
    icon: CreditCard,
    content: [
      'Project-based engagements typically require an upfront deposit prior to kickoff, with remaining milestones billed upon phase completion or prior to final deployment.',
      'Monthly retainer packages (such as Social Media Management or End-to-End growth plans) are billed in advance on a monthly cycle. Due to the custom nature of creative and engineering work, fees for completed phases or active retainer periods are non-refundable.',
    ],
  },
  {
    id: '05',
    title: 'Intellectual Property & Portfolio Rights',
    tag: 'Ownership',
    icon: Scale,
    content: [
      'Upon receipt of full payment, final approved deliverables (including custom website code, edited videos, and brand assets) become the property of the client, excluding third-party licensed fonts, stock media, or open-source frameworks.',
      'Verito Studio retains the right to showcase completed work, case studies, and non-confidential metrics in our portfolio, website, and social channels unless a separate Non-Disclosure Agreement (NDA) states otherwise.',
    ],
  },
  {
    id: '06',
    title: 'Limitation of Liability & Governing Law',
    tag: 'Legal',
    icon: ShieldAlert,
    content: [
      'Verito Studio shall not be liable for any indirect, incidental, or consequential damages arising from third-party platform outages (such as social media algorithm changes, hosting providers, or external APIs).',
      'These Terms and Conditions shall be governed by and construed in accordance with the laws of India, with jurisdiction in Maharashtra, India.',
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 pt-24 md:pt-16 pb-0 overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative w-full py-16 md:py-20 px-6 flex flex-col items-center">
        <div className="relative text-center w-full max-w-4xl">
          {/* <Image
            src="/three.svg"
            alt="Decorative accent"
            width={100}
            height={100}
            className="absolute hidden md:block -top-8 -rotate-12 -left-12 w-[85px] h-[45px] z-0 pointer-events-none select-none"
          />
          <Image
            src="/line.svg"
            alt="Underline accent"
            width={300}
            height={100}
            className="absolute hidden md:block -bottom-7 right-16 w-[240px] h-[65px] z-0 pointer-events-none select-none"
          /> */}

          <span className="inline-block text-xs font-medium uppercase tracking-widest text-gray-500 bg-gray-100 border border-gray-200 px-4 py-1.5 rounded-full mb-6">
            Legal • Last Updated: Oct 2026
          </span>

          <h1 className={`${sans.className} relative z-10 text-3xl sm:text-5xl md:text-6xl text-gray-900 leading-tight mb-6`}>
            Terms &amp; Conditions
          </h1>

          <p className="text-gray-600 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
            Clear expectations build great partnerships. Here is how we work, collaborate, and protect both your brand and ours at Verito Studio.
          </p>
        </div>
      </section>

      {/* 2. TERMS CONTENT CARDS */}
      <section className="py-5 px-6 bg-white">
        <div className="max-w-4xl mx-auto space-y-6">
          {termsSections.map((section) => {
            const IconComponent = section.icon;
            return (
              <div
                key={section.id}
                className="bg-white border border-gray-200 rounded-3xl p-7 md:p-9 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-center text-[#012cfa]">
                      <IconComponent size={20} />
                    </div>
                    <h2 className={`${sans.className} text-xl md:text-2xl text-gray-900`}>
                      {section.id}. {section.title}
                    </h2>
                  </div>
                  <span className="hidden sm:inline-block text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-700 font-medium">
                    {section.tag}
                  </span>
                </div>

                <div className="space-y-3 text-gray-600 text-sm md:text-base leading-relaxed">
                  {section.content.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. BOTTOM CTA CARD */}
      <section className="py-14 md:py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-tr from-orange-100 via-pink-100 to-purple-100 p-2.5 rounded-3xl shadow-lg">
            <div className="bg-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-50 text-[#012cfa]">
                  Questions?
                </span>
                <h3 className={`${sans.className} text-2xl md:text-3xl text-gray-900 mt-3`}>
                  Need clarification before starting a project?
                </h3>
                <p className="text-gray-600 text-sm mt-1">
                  Reach out to us at <a href="mailto:hello@veritostudio.com" className="text-[#012cfa] font-medium hover:underline">support@veritostudio.in</a> or read our Privacy Policy.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
                <Link
                  href="/privacy-policy"
                  className="px-6 py-3 rounded-2xl bg-gray-100 text-gray-900 font-medium text-sm hover:bg-gray-200 transition-all text-center"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="https://cal.com/verito-studio"
                  className="px-6 py-3 rounded-2xl bg-black text-white font-medium text-sm hover:bg-gray-800 transition-all inline-flex items-center justify-center gap-1.5"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}