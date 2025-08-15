import React from "react";
import { TimelineExperience } from "./TimelineExperience.tsx";
import { motion } from "framer-motion";

export function TimelineDemoExp() {
const data = [
{
  title: "Jan 2025 – May 2025",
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
        <h3 className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-200">Graduate Teaching Assistant - CSE 590: Computer Architecture</h3>
        <p className="text-sm text-neutral-400">University at Buffalo</p>
        <ul className="mt-2 list-disc list-inside text-sm text-neutral-300 space-y-1">
          <li> Assisted Professor in grading assignments, projects, and exams for a class of over 180 students.</li>
<li> Conducted regular office hours to support student learning, clarify concepts, and provide guidance on course material.</li>
<li> Collaborated with the teaching team to streamline grading workflows and manage regrade requests efficiently.</li>

        </ul>
      </div>
    </div>
    </motion.div>
  ),
},
  {
  title: "Jan 2023 – Dec 2024",
  content: (
        <motion.div
  initial={{ x: 200, opacity: 0 }}
  whileInView={{ x: 0, opacity: 1 }}
  transition={{ duration: 1.5, ease: "easeOut" }}
  viewport={{ once: false, amount: 0.2 }} // triggers when 30% of the element is visible
>
    <div className="flex items-start gap-4">
      <img
        src="ze.png"
        alt="ZE Logo"
        className="w-10 h-10 object-contain rounded-md mt-1"
      />
      <div>
        <h3 className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-200">Full Stack Developer</h3>
        <p className="text-sm text-neutral-400">Zemoso Technologies, Hyderabad</p>
        <ul className="mt-2 list-disc list-inside text-sm text-neutral-300 space-y-1">
          <li>Developed core services for self-checkout lane management, ensuring seamless device synchronization and reliability across 100K+ stores.</li>
          <li>Built an end-to-end testing pipeline using <strong>Jest</strong> and <strong>Cucumber</strong>, achieving 99.9% app uptime and reducing post-launch support tickets by 20%.</li>
          <li>Integrated <strong>MQTT</strong> for low-latency lane-to-backend communication, cutting delays by 40% and improving transaction responsiveness.</li>
          <li>Secured REST APIs with <strong>OAuth 2.0</strong> and <strong>OpenID Connect</strong>, streamlining access for 2,000+ active associates globally.</li>
          <li>Leveraged <strong>React Native</strong>, <strong>TypeScript</strong>, <strong>Redux</strong>, <strong>Kubernetes</strong>, <strong>Docker</strong>, and <strong>MQTT</strong> to deliver scalable, high-performance solutions.</li>
        </ul>
      </div>
    </div>
    </motion.div>
  ),
},
{
  title: "June 2021 – May 2022",
  content: (
        <motion.div
  initial={{ x: 200, opacity: 0 }}
  whileInView={{ x: 0, opacity: 1 }}
  transition={{ duration: 1.5, ease: "easeOut" }}
  viewport={{ once: false, amount: 0.2 }} // triggers when 30% of the element is visible
>
    <div className="flex items-start gap-4">
      <img
        src="samsung.png"
        alt="Samsung Logo"
        className="w-10 h-10 object-contain rounded-md mt-1"
      />
      <div>
        <h3 className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-200">Research Intern</h3>
        <p className="text-sm text-neutral-400">Samsung, Hyderabad</p>
        <ul className="mt-2 list-disc list-inside text-sm text-neutral-300 space-y-1">
          <li>Created a robust panoramic image stitching pipeline, achieving seamless alignment across 92% of test images for enhanced clarity.</li>
          <li>Optimized feature matching and blending techniques, reducing processing delays by 40% for high-resolution camera inputs and real-time rendering.</li>
          <li>Developed GPU-accelerated pipelines using <strong>CUDA</strong> and <strong>OpenCV</strong>, delivering a 1.5x performance boost for multi-image processing.</li>
          <li>Utilized <strong>OpenCV</strong>, <strong>SIFT</strong>, <strong>Perspective Transformation</strong>, <strong>Homography</strong>, <strong>FLANN</strong>, <strong>Image Blending</strong>, and <strong>RANSAC</strong> for efficient computer vision workflows.</li>
        </ul>
      </div>
    </div>
    </motion.div>
  ),
}

];


  return (
    <div className="relative w-full overflow-clip">
      <TimelineExperience data={data} />
    </div>
  );
}
