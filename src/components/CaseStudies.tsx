'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { assets } from '@/lib/assets';

export default function CaseStudies() {
  return (
    <section id="cases" className="relative overflow-hidden bg-[#001014] section-pad">
      <div className="site-shell">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center text-[28px] font-medium text-[#e9f4f9] sm:text-[36px]"
        >
          Our Case Studies
        </motion.h2>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto grid max-w-[1020px] grid-cols-1 overflow-hidden rounded-[30px] border border-[#00b4fd]/10 bg-[#021a22] shadow-[0_30px_90px_rgba(0,0,0,0.35)] md:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative min-h-[320px] overflow-hidden bg-[#001014] md:min-h-auto">
            <Image src={assets.Frame} alt="N7 case study artwork" width={640} height={560} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#001014]/90 via-transparent to-transparent" />
            <div className="absolute left-6 top-6 rounded-full border border-[#00b4fd]/15 bg-[#001014]/50 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[#00b4fd]">
              Getting Started
            </div>
          </div>

          <div className="p-8 md:p-12 flex flex-col justify-center gap-6">
            <p className="eyebrow text-[#00b4fd]">getting started</p>
            <h3 className="text-[28px] font-semibold leading-[1.1] text-[#e9f4f9]">
              How we help brand reach out to more people
            </h3>
            <p className="max-w-[520px] text-[13px] leading-[1.8] text-[#e9f4f9]/65">
              Our API banking helps you gain actionable insights, enable account aggregation, streamline onboarding, KYC, payment initiation, predictive budgeting, and enhanced scoring.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#00b4fd]">
              Read case study <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.article>

        <div className="mt-10 flex items-center justify-center gap-5">
          <button className="flex h-10 w-10 items-center justify-center rounded-full border border-[#00b4fd]/60 text-[#00b4fd] transition hover:bg-[#00b4fd]/10" aria-label="Previous case study">
            <ArrowLeft size={16} />
          </button>
          <div className="flex gap-2">
            <span className="h-2 w-10 rounded-full bg-[#00b4fd]" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
          </div>
          <button className="flex h-10 w-10 items-center justify-center rounded-full border border-[#00b4fd]/60 text-[#00b4fd] transition hover:bg-[#00b4fd]/10" aria-label="Next case study">
            <ArrowRight size={16} />
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 flex flex-col justify-between gap-8 md:flex-row md:items-center"
        >
          <div>
            <h3 className="max-w-[520px] text-[30px] font-semibold leading-[1.08] text-[#e9f4f9] sm:text-[36px]">
              Take the full advantage of going paper-less now.
            </h3>
            <p className="mt-4 max-w-[520px] text-[13px] leading-[1.8] text-[#e9f4f9]/60">
              CB7 helps your financial institution improve the client experience, automate and optimize procedures.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#contact" className="n7-button btn-outline text-white">Contact Us</a>
            <a href="#demo" className="n7-button btn-gradient text-white">Request Demo</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
