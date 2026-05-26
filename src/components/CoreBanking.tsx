'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { assets } from '@/lib/assets';

const features = [
  'Customer-On Boarding',
  'Managing deposits and withdrawals',
  'Transaction management',
  'Interest Calculation',
  'Payments processing',
  'CRM Activities',
  'Configuring New Banking Products',
  'Loan disbursal and Loan management',
  'Minimum balances and interest rates',
];

export default function CoreBanking() {
  return (
    <section className="relative overflow-hidden bg-[#001014] section-pad">
      <div className="pointer-events-none absolute right-[5%] top-[4%] hidden text-[220px] leading-none opacity-70 lg:block big-watermark">
        CB7
      </div>

      <div className="site-shell relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="max-w-[360px] text-[28px] font-medium leading-[1.08] text-[#e9f4f9] sm:text-[38px]">
              A complete cloud-based core banking.
            </h2>
            <p className="mt-5 max-w-[310px] text-[13px] leading-[1.7] text-[#e9f4f9]/65">
              Faster time to market with our cloud-based core banking services.
            </p>
            <a href="#demo" className="n7-button btn-gradient mt-7 text-white">
              Request Demo
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <Image src={assets.image3} alt="CB7 banking dashboard" width={1132} height={1040} className="ml-auto w-full max-w-[660px] rounded-[3px] border border-[#00b4fd]/35 shadow-[0_32px_80px_rgba(0,0,0,0.28)]" />
          </motion.div>
        </div>

        <div className="mt-20 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:-ml-24"
          >
            <Image src={assets.maskGroup} alt="CB7 operations workspace" width={793} height={366} className="w-full max-w-[560px] rounded-[3px] border border-[#00b4fd]/35 shadow-[0_26px_70px_rgba(0,0,0,0.26)]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="max-w-[390px] text-[22px] font-medium leading-[1.18] text-[#e9f4f9] sm:text-[30px]">
              Run a more flexible banking and CRM simple banking application.
            </h3>
            <p className="mt-5 text-[13px] font-medium text-[#e9f4f9]/80">What you will get:</p>
            <div className="mt-4 grid grid-cols-1 gap-x-7 gap-y-3 sm:grid-cols-2">
              {features.map((feat) => (
                <div key={feat} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#00b4fd] text-[#001014]">
                    <Check size={10} strokeWidth={4} />
                  </span>
                  <span className="text-[12px] leading-[1.45] text-[#e9f4f9]/68">{feat}</span>
                </div>
              ))}
            </div>
            <a href="#contact" className="mt-6 inline-flex items-center text-[12px] font-medium text-[#00b4fd]">
              Learn more about CB7
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mt-20 overflow-hidden rounded-[8px] border border-[#00b4fd]/10 bg-[#021a22] px-6 py-9 sm:px-12"
        >
          <div className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 text-[170px] leading-none big-watermark md:block">
            CB7
          </div>
          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <h3 className="max-w-[420px] text-[24px] font-medium leading-[1.12] text-[#e9f4f9]">
                Take the full advantage of going paper-less now.
              </h3>
              <p className="mt-4 max-w-[440px] text-[12px] leading-[1.7] text-[#e9f4f9]/58">
                CB7 helps your financial institution improve the client experience, automate and optimize procedures.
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
