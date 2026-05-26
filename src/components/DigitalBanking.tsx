'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { assets } from '@/lib/assets';

const sections = [
  {
    phone: assets.iPhone13Pro,
    headline: 'Fully compliant with regulatory requirement',
    body: "The governance of risk management with regulations is achieved by our risk framework that is fully integrated to work with a digital bank's operational protocols.",
    points: ['Pre-integrated Security System', 'Fully Compliant Requirement', 'Digitally Connected Core'],
  },
  {
    phone: assets.iPhone13ProAlt1,
    headline: 'No legacy IT systems',
    body: 'Our digital banking solution helps financial institutions take advantage of transformation while improving customer trust and compliance.',
    points: ['Adaptive API monetization', 'Ambient User Experience', 'Cloud-native with lower TCO'],
  },
  {
    phone: assets.iPhone13ProAlt2,
    headline: 'No traditional branches',
    body: 'Our out-of-the-box banking experience helps you accelerate innovation while reducing risks and operating costs.',
    points: ['Branchless Banking', 'Digital Transformation Capability', 'Optimized and Scalable'],
  },
];

export default function DigitalBanking() {
  return (
    <section id="digital" className="relative overflow-hidden bg-[#eaf7fc] text-[#061920]">
      <div className="flex h-11 items-center justify-center gap-7 overflow-hidden border-y border-[#001014]/10 bg-white text-[16px] font-semibold text-[#061920] sm:text-[18px]">
        {['N7', 'Say', 'to the new way of banking', 'CB7', 'Say'].map((item, index) => (
          <span key={`${item}-${index}`} className="flex shrink-0 items-center gap-3">
            <Sparkles size={16} className="text-[#00b4fd]" />
            {item}
          </span>
        ))}
      </div>

      <div className="pointer-events-none absolute left-[-180px] top-32 h-[640px] w-[640px] rounded-full border border-[#00b4fd]/20" />
      <div className="pointer-events-none absolute left-[-130px] top-44 h-[520px] w-[520px] rounded-full border border-[#00b4fd]/18" />
      <div className="pointer-events-none absolute right-[-180px] bottom-36 h-[620px] w-[620px] rounded-full border border-[#00b4fd]/18" />

      <div className="site-shell relative py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="max-w-[360px] text-[30px] font-medium leading-[1.08] sm:text-[42px]">
              Digital banking out-of-the-box
            </h2>
            <p className="mt-5 max-w-[330px] text-[13px] leading-[1.75] text-[#1b3942]/70">
              N7 helps your financial institution improve the client experience, automate and optimize procedures.
            </p>
            <a href="#demo" className="n7-button btn-gradient mt-7 text-white">
              Request Demo
            </a>
          </motion.div>

          <div className="grid grid-cols-1 gap-16">
            {sections.map((sec, i) => (
              <motion.div
                key={sec.headline}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
                className={`grid grid-cols-1 items-center gap-8 sm:grid-cols-[170px_1fr] ${i === 1 ? 'sm:grid-cols-[1fr_170px]' : ''}`}
              >
                <div className={`mx-auto w-[150px] sm:w-[170px] ${i === 1 ? 'sm:order-2' : ''}`}>
                  <Image src={sec.phone} alt="N7 mobile banking screen" width={269} height={543} className="w-full drop-shadow-[0_20px_35px_rgba(2,21,32,0.16)]" />
                </div>
                <div className={i === 1 ? 'sm:order-1' : ''}>
                  <h3 className="max-w-[300px] text-[18px] font-medium leading-[1.25]">{sec.headline}</h3>
                  <p className="mt-4 max-w-[360px] text-[12px] leading-[1.8] text-[#1b3942]/68">{sec.body}</p>
                  <div className="mt-5 space-y-2.5">
                    {sec.points.map((pt) => (
                      <div key={pt} className="flex items-center gap-2.5">
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#006ef5] text-white">
                          <Check size={9} strokeWidth={4} />
                        </span>
                        <span className="text-[12px] text-[#1b3942]/78">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mt-20 overflow-hidden rounded-[8px] bg-[#00151c] px-6 py-9 text-white sm:px-12"
        >
          <div className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 text-[150px] leading-none big-watermark md:block">
            N7
          </div>
          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <h3 className="max-w-[420px] text-[24px] font-medium leading-[1.12]">
                Take the full advantage of going paper-less now.
              </h3>
              <p className="mt-4 max-w-[460px] text-[12px] leading-[1.7] text-white/58">
                N7 helps your financial institution improve the client experience, automate and optimize procedures.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#contact" className="n7-button btn-outline text-white">Contact Us</a>
              <a href="#demo" className="n7-button btn-gradient text-white">Request Demo</a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
