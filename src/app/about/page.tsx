"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-gray-800 px-6 py-20">

      {/* About DivineGuardian */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto mb-20"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
          About <span className="text-blue-600">DivineGuardian</span>
        </h1>
        <div className="h-1 w-20 bg-blue-600 rounded-full mb-8" />
        <p className="text-gray-600 leading-relaxed mb-5 text-lg">
          DivineGuardian is a student-focused digital platform created to support
          learning, personal development, and responsible parental involvement.
          The platform blends technology, education principles, and structured
          guidance to help students thrive.
        </p>
        <p className="text-gray-600 leading-relaxed text-lg">
          Our approach emphasizes simplicity, clarity, and ethical responsibility,
          ensuring that families and schools can confidently use modern tools
          to support the next generation.
        </p>
      </motion.section>

      {/* Services */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="max-w-5xl mx-auto mb-20"
      >
        <h2 className="text-3xl font-semibold mb-10">
          What We Provide
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {["Student support tools for learning consistency and engagement",
            "Parent-focused insights for better guidance and involvement",
            "Secure communication and reporting features",
            "Scalable solutions for families and educational institutions",
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <p className="text-gray-700 leading-relaxed">{item}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Founder Section */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-5xl mx-auto"
      >
        <h2 className="text-3xl font-semibold mb-6">
          About the Founder
        </h2>
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <p className="text-gray-600 leading-relaxed mb-5 text-lg">
            DivineGuardian was founded by <strong>Ikenna Alexander Achikeh</strong>,
            a seasoned Nigerian public-sector administrator, educational strategist,
            and certified teacher with over 15 years of leadership experience in
            education and governance.
          </p>
          <p className="text-gray-600 leading-relaxed text-lg">
            His work focuses on improving student outcomes, strengthening family
            involvement in education, and responsibly applying technology to solve
            real-world challenges in learning and personal development.
          </p>
        </div>
      </motion.section>

    </main>
  );
}
