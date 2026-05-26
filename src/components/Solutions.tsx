'use client';
import { motion } from 'framer-motion';
import { ArrowUpRight, Banknote, Landmark, Network, ReceiptText, WalletCards } from 'lucide-react';

const solutions = [
  {
    title: 'Core Banking CB7',
    icon: Landmark,
    badge: null,
    desc: 'CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.',
  },
  {
    title: 'Digital Banking N7',
    icon: WalletCards,
    badge: null,
    desc: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients.',
  },
  {
    title: 'Open Banking',
    icon: Network,
    badge: null,
    desc: 'Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.',
  },
  {
    title: 'Loan Origination System',
    icon: ReceiptText,
    badge: 'NBFC',
    desc: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients.',
  },
  {
    title: 'Loan Management System',
    icon: Banknote,
    badge: 'NBFC',
    desc: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients.',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

export default function Solutions() {
  return (
    <section id="solutions" className="relative overflow-hidden bg-[#001014] section-pad">
      <div className="site-shell">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-28"
          >
            <h2 className="font-archivo text-[28px] font-medium leading-[1.12] text-[#e9f4f9] sm:text-[36px] lg:text-[42px]">
              All of our solutions are tailor-made to your needs
            </h2>
            <a href="#demo" className="n7-button btn-gradient mt-8 text-white">
              View All Solutions
            </a>
          </motion.div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-11 sm:grid-cols-2">
            {solutions.map((sol, i) => (
              <motion.div
                key={sol.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                className="group"
              >
                <div className="mb-4 flex h-8 items-center justify-between">
                  <sol.icon size={24} className="text-[#e9f4f9]/70" strokeWidth={1.2} />
                  {sol.badge && (
                    <span className="eyebrow text-[#00b4fd]">
                      {sol.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-archivo text-[18px] font-medium leading-snug text-[#e9f4f9]">
                  {sol.title}
                </h3>
                <p className="mt-4 text-[12px] leading-[1.75] text-[#e9f4f9]/58">
                  {sol.desc}
                </p>
                <div className="mt-5 flex items-center gap-1.5 text-[12px] font-medium text-[#00b4fd] transition-all group-hover:gap-3">
                  Learn more <ArrowUpRight size={14} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
