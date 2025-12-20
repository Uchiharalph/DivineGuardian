"use client";

import AnimatedLogo from "@/components/AnimatedLogo";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-100 overflow-hidden">

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center min-h-screen px-6">

        {/* Animated Logo */}
        <AnimatedLogo />

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.8, duration: 1.2 }}
          className="text-4xl md:text-5xl font-bold mt-8 text-blue-700"
        >
          DivineGuardian
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.2, duration: 1.2 }}
          className="text-gray-600 mt-4 max-w-xl mx-auto text-lg"
        >
          Supporting Students. Empowering Parents. Strengthening Education.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.6, duration: 1.2 }}
          className="mt-8 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#about"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          >
            Learn More
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-gray-300 text-gray-800 rounded-lg hover:bg-gray-100 transition"
          >
            Request Demo
          </a>
        </motion.div>

        {/* Decorative Shapes */}
        <div className="absolute top-[-100px] left-[-100px] w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply opacity-30 animate-pulse"></div>
        <div className="absolute bottom-[-120px] right-[-80px] w-96 h-96 bg-pink-100 rounded-full mix-blend-multiply opacity-30 animate-pulse"></div>

      </section>

      {/* Services Section */}
      <section id="about" className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            transition={{ duration: 1 }}
            className="p-6 bg-gray-50 rounded-xl shadow"
          >
            <h3 className="text-xl text-black font-semibold mb-3">Student Support</h3>
            <p className="text-gray-600">
              Tools to encourage consistent learning, engagement, and positive habits.
            </p>
          </motion.div>

          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="p-6 bg-gray-50 rounded-xl shadow"
          >
            <h3 className="text-xl text-black font-semibold mb-3">Parent Engagement</h3>
            <p className="text-gray-600">
              Insights and guidance to help parents actively support their child’s growth.
            </p>
          </motion.div>

          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="p-6 bg-gray-50 rounded-xl shadow"
          >
            <h3 className="text-xl text-black font-semibold mb-3">Progress Insights</h3>
            <p className="text-gray-600">
              Clear summaries and reports highlighting trends and areas to focus on.
            </p>
          </motion.div>
        </div>
      </section>

    </main>
  );
}
