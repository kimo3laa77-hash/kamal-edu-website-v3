'use client';

import { motion } from 'motion/react';
import { Brain, CheckCircle, MessageSquare, ShieldCheck, Zap, BarChart } from 'lucide-react';

const features = [
  {
    icon: <Brain className="w-6 h-6" />,
    title: 'Smart Learning System',
    description: 'AI-driven personalized learning paths tailored to each student\'s pace.',
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
  },
  {
    icon: <CheckCircle className="w-6 h-6" />,
    title: 'Interactive Quizzes',
    description: 'Engaging assessments that adapt in real-time to test true understanding.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
  {
    icon: <MessageSquare className="w-6 h-6" />,
    title: 'Real-time Feedback',
    description: 'Instant grading and constructive feedback to accelerate the learning loop.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: 'Assistant Monitoring',
    description: 'Empower teaching assistants with tools to track progress and intervene.',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Lightning Fast',
    description: 'Built on modern architecture ensuring zero lag during live sessions.',
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
  },
  {
    icon: <BarChart className="w-6 h-6" />,
    title: 'Advanced Analytics',
    description: 'Comprehensive dashboards for teachers to monitor class performance.',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function Features() {
  return (
    <section id="features" className="py-24 px-6 md:px-12 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-outfit font-bold mb-4"
          >
            Powerful features for modern education
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-neutral-400 max-w-2xl mx-auto text-lg"
          >
            Everything you need to manage courses, engage students, and track progress in one unified platform.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className={`inline-flex p-3 rounded-2xl ${feature.bg} ${feature.color} mb-6`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 font-outfit">
                {feature.title}
              </h3>
              <p className="text-neutral-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
