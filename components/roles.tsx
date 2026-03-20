'use client';

import { motion } from 'motion/react';
import { User, Users, Shield } from 'lucide-react';

const roles = [
  {
    icon: <User className="w-6 h-6" />,
    title: 'Student',
    description: 'Learn at your own pace with personalized content, interactive quizzes, and instant AI feedback.',
    color: 'from-violet-500/20 to-indigo-500/5',
    border: 'border-violet-500/20',
    iconColor: 'text-violet-400',
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Teacher',
    description: 'Create engaging courses, monitor class performance, and provide targeted support where needed.',
    color: 'from-emerald-500/20 to-teal-500/5',
    border: 'border-emerald-500/20',
    iconColor: 'text-emerald-400',
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Assistant',
    description: 'Help manage large classes, grade assignments efficiently, and support struggling students.',
    color: 'from-amber-500/20 to-orange-500/5',
    border: 'border-amber-500/20',
    iconColor: 'text-amber-400',
  },
];

export function Roles() {
  return (
    <section id="roles" className="py-24 px-6 md:px-12 bg-[#050505] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-outfit font-bold mb-4"
          >
            Built for everyone
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-neutral-400 max-w-2xl mx-auto text-lg"
          >
            Tailored experiences for every role in the educational ecosystem.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {roles.map((role, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`relative p-8 rounded-3xl bg-gradient-to-b ${role.color} border ${role.border} backdrop-blur-xl overflow-hidden group`}
            >
              <div className="absolute inset-0 bg-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className={`inline-flex p-4 rounded-2xl bg-black/50 ${role.iconColor} mb-6 shadow-xl`}>
                {role.icon}
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4 font-outfit">
                {role.title}
              </h3>
              <p className="text-neutral-300 leading-relaxed">
                {role.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
