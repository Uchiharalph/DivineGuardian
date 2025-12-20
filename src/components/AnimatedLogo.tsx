"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AnimatedLogo() {
  return (
    <div className="flex justify-center items-center relative">
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{
          duration: 2.5,
          ease: "easeInOut",
        }}
        className="absolute"
      >
        <Image
          src="/Logo2.svg"
          alt="DivineGuardian Initial Logo"
          width={140}
          height={140}
          priority
        />
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 2.5,
          ease: "easeInOut",
        }}
      >
        <Image
          src="/Logo.png"
          alt="DivineGuardian Final Logo"
          width={140}
          height={140}
          priority
        />
      </motion.div>
    </div>
  );
}
