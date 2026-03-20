'use client';

import { motion } from 'motion/react';
import { PlayCircle, CheckSquare, LineChart } from 'lucide-react';

const steps = [
  {
    icon: <PlayCircle className="w-8 h-8" />,
    title: 'Watch Lessons',
    description: 'Access high-quality video content and interactive materials anytime, anywhere.',
    delay: 0,
  },
  {
    icon: <CheckSquare className="w-8 h-8" />,
    title: 'Solve Quizzes',
    description: 'Test your knowledge with dynamic assessments tailored to your progress.',
    delay: 0.2,
  },
  {
    icon: <LineChart className="w-8 h-8" />,
    title: 'Get Feedback',
    description: 'Receive instant, actionable insights from teachers and AI assistants.',
    delay: 0.4,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 md:px-12 bg-[#050505] relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-violet-600/10 blur-[120px] rounded-[100%] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-outfit font-bold mb-4"
          >
            How it works
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-neutral-400 max-w-2xl mx-auto text-lg"
          >
            A seamless three-step process designed to maximize learning efficiency.
          </motion.p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2 z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: step.delay, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex flex-col items-center text-center max-w-sm"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-20 h-20 rounded-3xl bg-[#0a0a0a] border border-white/10 flex items-center justify-center text-violet-400 mb-8 shadow-2xl shadow-violet-500/10"
              >
                {step.icon}
              </motion.div>
              <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10 text-sm font-bold text-neutral-400 mb-6">
                {index + 1}
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4 font-outfit">
                {step.title}
              </h3>
              <p className="text-neutral-400 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
