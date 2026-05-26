'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bell, CreditCard, Send } from 'lucide-react';
import { assets } from '@/lib/assets';

const logos = ['SHELLS', 'SmartFinder', 'Zoomerr', 'ArtVenue', 'kontrastr', 'WAVESMARATHON'];

const transactions = [
  { label: 'To Jin', date: '12 Jun 2022', amount: '-$59', tone: 'bg-[#9280fd]' },
  { label: 'From Google', date: '10 Jun 2022', amount: '+$859', tone: 'bg-[#1738ad]' },
  { label: 'To David', date: '7 Jun 2022', amount: '-$479', tone: 'bg-[#9280fd]' },
];

export default function Hero() {
  return (
    <section className="hero-bg relative overflow-hidden pt-24 pb-12 md:pt-28 md:pb-20">
      <div className="site-shell relative">
        <div className="grid min-h-[520px] grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-[510px]"
          >
            <h1 className="font-archivo text-[42px] wrap-anywhere font-medium leading-[1.06] text-[#e9f4f9] sm:text-[56px] lg:text-[68px]">
              The new foundation of modern bankingy
            </h1>
            <p className="mt-5 max-w-[420px] text-[14px] leading-[1.75] text-[#e9f4f9]/72">
              We drive innovation and growth, provide seamless customer experience and operational excellence.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#demo" className="n7-button btn-gradient text-white">
                Request Demo
              </a>
              <a href="#contact" className="n7-button btn-outline text-white">
                Contact Us
              </a>
            </div>

            <div className="mt-14">
              <p className="mb-4 text-[11px] font-medium text-[#e9f4f9]/65">Trusted By:</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                {logos.map((logo) => (
                  <span key={logo} className="flex items-center gap-2 text-[10px] font-semibold text-[#8ca0ad]/85">
                    <span className="h-2 w-2 rounded-full border border-[#8ca0ad]/70" />
                    {logo}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative mx-auto h-[330px] w-full max-w-[560px] lg:h-[390px]"
          >
            <div className="absolute left-[10%] top-[8%] h-[230px] w-[220px] overflow-hidden rounded-[18px] md:h-[278px] md:w-[258px]">
              <Image src={assets.pexelsPhoto} alt="Banking customer" width={363} height={301} className="h-full w-full object-cover" priority />
            </div>

            <div className="absolute right-[2%] top-[16%] w-[190px] rounded-[8px] bg-[#f7fbff] p-3 text-[#101827] shadow-[0_24px_70px_rgba(0,0,0,0.25)] sm:right-[8%] sm:w-[215px]">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="text-[9px] text-slate-500">Good Morning</p>
                  <p className="text-[11px] font-bold">Toni Kross</p>
                </div>
                <Bell size={14} />
              </div>
              <p className="text-[9px] text-slate-500">Total balance</p>
              <p className="text-[19px] font-bold text-[#081e69]">$42,295.00</p>
              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-200 pt-3">
                {[
                  { icon: Send, label: 'Transfer' },
                  { icon: CreditCard, label: 'Add' },
                  { icon: ArrowUpRight, label: 'More' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="text-center">
                    <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-[6px] bg-[#e8efff] text-[#081e69]">
                      <Icon size={13} />
                    </span>
                    <p className="mt-1 text-[7px] font-semibold">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute bottom-[10%] left-[2%] w-[280px] rounded-[8px] bg-white/80 p-3 text-[#101827] shadow-[0_24px_70px_rgba(0,0,0,0.25)] backdrop-blur sm:left-[8%] sm:w-[340px]">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[11px] font-bold">Recent activity</p>
                <span className="rounded-full bg-[#081e69] px-2 py-1 text-[7px] text-white">Week</span>
              </div>
              <div className="space-y-2">
                {transactions.map((tx) => (
                  <div key={tx.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`h-7 w-7 rounded-[7px] ${tx.tone}`} />
                      <div>
                        <p className="text-[10px] font-semibold">{tx.label}</p>
                        <p className="text-[8px] text-slate-500">{tx.date}</p>
                      </div>
                    </div>
                    <p className="text-[10px] font-bold">{tx.amount}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
