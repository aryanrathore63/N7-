'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { assets } from '@/lib/assets';

const posts = [
  {
    title: 'How we help brands reach out to more people',
    author: 'David Grohl',
    date: '17/08/24',
  },
  {
    title: 'How to transition from a traditional to a digital bank',
    author: 'David Grohl',
    date: '17/08/24',
  },
  {
    title: 'The future of open banking and API monetization',
    author: 'David Grohl',
    date: '17/08/24',
  },
];

export default function Insights() {
  return (
    <section id="insights" className="relative overflow-hidden bg-[#001014] section-pad">
      <div className="site-shell">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="max-w-[520px] text-[28px] font-medium leading-[1.12] text-[#e9f4f9] sm:text-[38px]">
              Get yourself up-to-speed on all the things happening in fintech
            </h2>
            <a href="#" className="n7-button btn-outline mt-8 text-white">
              Insights
            </a>
          </motion.div>

          <div className="grid grid-cols-1 gap-4">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid min-h-[280px] grid-cols-1 gap-6 overflow-hidden rounded-[26px] border border-[#00b4fd]/10 bg-[#021a22] p-0 shadow-[0_32px_80px_rgba(0,0,0,0.25)] sm:grid-cols-[1.1fr_0.9fr]"
            >
              <div className="relative overflow-hidden bg-[#041b2c]">
                <Image src={assets.Frame} alt="Fintech feature" width={840} height={520} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001014]/85 via-transparent to-transparent" />
              </div>
              <div className="flex flex-col justify-center gap-6 p-8 md:p-10">
                <span className="eyebrow text-[#00b4fd]">Getting started</span>
                <h3 className="text-[22px] font-semibold leading-[1.1] text-[#f8fbff] md:text-[26px]">
                  How to transition from a traditional to a digital bank
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-[12px] text-[#a7c8e7]">
                  <span>{posts[0].author}</span>
                  <span className="text-[#e9f4f9]/30">/</span>
                  <span>{posts[0].date}</span>
                </div>
                <a href="#" className="n7-button btn-outline text-white w-fit">
                  Read More
                </a>
              </div>
            </motion.article>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {posts.slice(1).map((post, index) => (
                <motion.article

                  key={post.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-[20px] border border-[#00b4fd]/10 bg-[#021a22] p-5 shadow-[0_18px_60px_rgba(0,0,0,0.2)]"
                >
                  <div className="mb-4 overflow-hidden rounded-[16px] bg-[#041b2c]">
                    <Image src={assets.frameImage} alt="Insight card" width={320} height={240} className="h-28 w-full object-cover" />
                  </div>
                  <span className="eyebrow text-[#00b4fd]">Getting started</span>
                  <h4 className="mt-3 text-[17px] font-semibold leading-[1.25] text-[#e9f4f9]">
                    {post.title}
                  </h4>
                  <div className="mt-4 flex items-center justify-between text-[11px] text-[#a7c8e7]">
                    <span>{post.author}</span>
                    <span>{post.date}</span>
                  </div>
                </motion.article>
              ))}
            </div>

            <div className="flex justify-end">
              <a href="#" className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#00b4fd]">
                Read all insights
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
