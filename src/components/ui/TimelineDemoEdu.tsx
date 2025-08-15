import React from "react";
import { TimelineEducation } from "./TimelineEducation.tsx";
import { motion } from "framer-motion";

export function TimelineDemoEdu() {
    const data = [
  {
    title: "Jan 2024 – May 2025",
    content: (
      <motion.div
        initial={{ x: 200, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.2 }} // triggers when 30% of the element is visible
      >
      <div className="flex items-start gap-4">
      <img
        src="ub1.png"
        alt="UB Logo"
        className="w-10 h-10 object-contain rounded-md mt-1"
      />
      <div>
        <h3 className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-200">M.S. in Computer Science</h3>
        <p className="text-sm text-neutral-400">University at Buffalo, SUNY</p>
        <ul className="mt-2 list-disc list-inside text-sm text-neutral-300 space-y-1">
          <li>GPA: 3.74/4.0</li>
          <li>Coursework: Machine Learning, Deep Learning, Computer Vision, Analysis of Algorithms, Operating Systems, Computer Security, Data Intensive Computing, Data Models and Query Languages, Computer Architecture, Computer Networks</li>
        </ul>
      </div>
      </div>
      </motion.div>
    ),
  },
  {
    title: "Aug 2019 – May 2023",
    content: (
      <motion.div
        initial={{ x: 200, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.2 }} // triggers when 30% of the element is visible
      >
      <div className="flex items-start gap-4">
      <img
        src="srkr.png"
        alt="SRKR Logo"
        className="w-10 h-10 object-contain rounded-md mt-1"
      />
      <div>
        <h3 className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-200">B.Tech in Computer Science</h3>
        <p className="text-sm text-neutral-400">SRKR Engineering College</p>
        <ul className="mt-2 list-disc list-inside text-sm text-neutral-300 space-y-1">
          <li>GPA: 9.11/10</li>
        </ul>
      </div>
      </div>
      </motion.div>
    ),
  },
];

  return (
    <div className="relative w-full overflow-clip">
      <TimelineEducation data={data} />
    </div>
  );
}
