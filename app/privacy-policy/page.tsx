'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Anton } from 'next/font/google';
import { ArrowUpRight, Lock, Eye, Database, Share2, Cookie, UserCheck } from 'lucide-react';
import Footer from '../comp/Footer';

const sans = Anton({
  subsets: ['latin'],
  weight: '400',
});

const privacySections = [
  {
    id: '01',
    title: 'Information We Collect',
    tag: 'Data Collection',
    icon: Database,
    content: [
      'When you visit Verito Studio, book a strategy call, or submit a project inquiry, we may collect personal and business information such as your name, email address, phone number, company name, website URL, and project requirements.',
      'We also automatically collect non-identifying technical data such as browser type, device information, pages visited, and referral sources to improve site performance and user experience.',
    ],
  },
  {
    id: '02',
    title: 'How We Use Your Information',
    tag: 'Purpose',
    icon: Eye,
    content: [
      'To respond to your inquiries, schedule discovery calls, and prepare tailored proposals or statements of work.',
      'To deliver, manage, and optimize our social media, content production, and website development services.',
      'To analyze website traffic, improve our digital experience, and maintain security across our platforms.',
    ],
  },
  {
    id: '03',
    title: 'Third-Party Tools & Integrations',
    tag: 'Partners',
    icon: Share2,
    content: [
      'We rely on trusted third-party platforms to operate smoothly such as Cal.com for booking strategy calls, Vercel for hosting, cloud media storage providers, and analytics tools.',
      'These service providers only access information necessary to perform their functions on our behalf and are obligated to protect your data. We never sell or rent your personal information to third parties.',
    ],
  },
  {
    id: '04',
    title: 'Cookies & Analytics',
    tag: 'Tracking',
    icon: Cookie,
    content: [
      'Our website may use essential cookies and privacy-friendly analytics to understand visitor engagement and page load performance.',
      'You can control or disable cookies at any time through your browser settings without restricting core access to our website.',
    ],
  },
  {
    id: '05',
    title: 'Data Security & Retention',
    tag: 'Protection',
    icon: Lock,
    content: [
      'We implement industry-standard technical and organizational safeguards to protect your business assets, credentials, and personal information from unauthorized access or disclosure.',
      'We retain your information only for as long as necessary to fulfill active client engagements, legal obligations, or legitimate business records.',
    ],
  },
  {
    id: '06',
    title: 'Your Privacy Rights & Contact',
    tag: 'Your Control',
    icon: UserCheck,
    content: [
      'You have the right to request access to, correction of, or deletion of the personal information we hold about you at any time.',
      'To exercise your privacy rights or ask questions about this policy, please contact us directly at hello@veritostudio.com.',
    ],
  },
];

export default function PrivacyPolicyPage() {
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
            Privacy • Last Updated: Oct 2026
          </span>

          <h1 className={`${sans.className} relative z-10 text-3xl sm:text-5xl md:text-6xl text-gray-900 leading-tight mb-6`}>
            Privacy Policy
          </h1>

          <p className="text-gray-600 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
            Your trust matters to us. This policy outlines what information Verito Studio collects, how we use it to build your brand, and how we keep it secure.
          </p>
        </div>
      </section>

      {/* 2. PRIVACY CONTENT CARDS */}
      <section className="py-5 px-6 bg-white">
        <div className="max-w-4xl mx-auto space-y-6">
          {privacySections.map((section) => {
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
          <div className="bg-gradient-to-tr from-purple-100 via-blue-100 to-orange-100 p-2.5 rounded-3xl shadow-lg">
            <div className="bg-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-50 text-[#012cfa]">
                  Transparency First
                </span>
                <h3 className={`${sans.className} text-2xl md:text-3xl text-gray-900 mt-3`}>
                  Have a question about your data or privacy?
                </h3>
                <p className="text-gray-600 text-sm mt-1">
                  Email us anytime at <a href="mailto:hello@veritostudio.com" className="text-[#012cfa] font-medium hover:underline">support@veritostudio.in</a> or review our Terms &amp; Conditions.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
                <Link
                  href="/terms"
                  className="px-6 py-3 rounded-2xl bg-gray-100 text-gray-900 font-medium text-sm hover:bg-gray-200 transition-all text-center"
                >
                  Terms &amp; Conditions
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