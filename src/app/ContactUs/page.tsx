"use client";

import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-gray-800 px-6 py-20">

      {/* Header */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center mb-20"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
          Contact <span className="text-blue-600">Us</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          We’d love to hear from you. Whether you’re a parent, student, or
          institution, reach out and we’ll respond as soon as possible.
        </p>
      </motion.section>

      {/* Contact Cards */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8"
      >
        {/* Email Card */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-white rounded-2xl shadow-sm hover:shadow-md transition p-8 text-center"
        >
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-blue-50 rounded-full">
              <Mail className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <h2 className="text-xl font-semibold mb-2">Email Us</h2>
          <p className="text-gray-600 mb-4">
            Send us an email and we’ll get back to you shortly.
          </p>
          <a
            href="mailto:alexachikeh@divineguardian.com"
            className="text-blue-600 font-medium hover:underline"
          >
            alexachikeh@divineguardian.org
          </a>
        </motion.div>

        {/* Phone Card */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="bg-white rounded-2xl shadow-sm hover:shadow-md transition p-8 text-center"
        >
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-green-50 rounded-full">
              <Phone className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <h2 className="text-xl font-semibold mb-2">Call Us</h2>
          <p className="text-gray-600 mb-4">
            Prefer to talk? Give us a call during business hours.
          </p>
          <a
            href="tel:+2348165533894"
            className="text-green-600 font-medium hover:underline"
          >
            +234 816 553 3894
          </a>
        </motion.div>
      </motion.section>

      {/* Footer Note */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-4xl mx-auto text-center mt-20"
      >
        <p className="text-gray-500">
          DivineGuardian is committed to clear communication, trust, and
          responsible engagement with families and educational institutions.
        </p>
      </motion.section>

    </main>
  );
}
