"use client";

import React from "react";
import {
  SiPython, SiC, SiCplusplus, SiJavascript, SiTypescript, SiR, SiHtml5, SiCss3, SiMysql,
  SiReact, SiReactrouter, SiRedux, SiNodedotjs, SiJest, SiAppium, SiSpringboot, SiApachespark,
  SiApachehadoop, SiGit, SiGithub, SiDocker, SiAndroidstudio,
  SiFigma, SiTailwindcss, SiVercel, SiFramer, SiPostman,
   SiMongodb, SiPostgresql, SiFirebase,
  SiNumpy, SiPandas, SiOpencv, SiTensorflow, SiPytorch, SiOpenaigym
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { VscAzure } from "react-icons/vsc";
import { IconCloud } from "./IconCloud.tsx";
import { TypingAnimation } from "./TypingAnimation.tsx";
import { motion } from "framer-motion";

const SkillBlock = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6 shadow-[0_0_0_1px_#1a1a1a_inset] transition-transform duration-300 hover:border-neutral-600 hover:shadow-[0_0_0_2px_#333_inset] hover:scale-160 hover:bg-neutral-800 focus:outline-2">
    <h3 className="font-sans text-lg md:text-lg font-semibold bg-clip-text text-transparent text-center bg-gradient-to-b from-neutral-100 to-black-400 pb-3">{title}</h3>
    <div className="flex flex-wrap justify-center gap-x-10 gap-y-6">{children}</div>
  </div>
);

const IconItem = ({ icon, label, color }: { icon: React.ReactNode; label: string; color: string }) => (
  <div className="flex flex-col items-center text-center w-24 space-y-1 group transition duration-300 ease-in-out hover:scale-110">
    <div className="text-3xl transition-transform group-hover:animate-bounce" style={{ color }}>{icon}</div>
    <span className="text-sm">{label}</span>
  </div>
);

const slugs = [
  "java", "python", "c", "cplusplus", "javascript", "typescript", "r", "html5", "css3", "sql",
  "react", "reactrouter", "redux", "nodedotjs", "jest", "appium", "springboot", "apachespark",
  "git", "github", "docker", "androidstudio", "figma", "tailwindcss",
 "framermotion", "postman",, "microsoftazure", "mongodb", "postgresql", "firebase",
  "numpy", "pandas", "opencv", "tensorflow", "pytorch", "openaigym"
];

const SkillsSection = (props: React.HTMLAttributes<HTMLElement>) => {
  return (
    <section id="skills" {...props} className="bg-black text-white py-20 px-6 overflow-hidden">
      <p className="pl-3 pt-5 text-4xl md:text-6xl font-bold">
        <TypingAnimation>Technologies & Tools</TypingAnimation>
      </p>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:gap-24 gap-12">


        {/* Left: 3D Icon Cloud */}
        <div className="md:w-5/12 flex justify-center items-center pb-5">
        <motion.div
  initial={{ x: -200, opacity: 0 }}
  whileInView={{ x: 0, opacity: 1 }}
  transition={{ duration: 1.5, ease: "easeOut" }}
  viewport={{ once: false, amount: 0.2 }} // triggers when 30% of the element is visible
>
          <IconCloud iconSlugs={slugs} />
          </motion.div>
        </div>

        {/* Right: Skills Grid */}
        
        <div className="md:w-7/12 flex flex-col gap-6">
        <motion.div
  initial={{ y: -200, opacity: 0 }}
  whileInView={{ y: 0, opacity: 1 }}
  transition={{ duration: 1.2, ease: "easeOut" }}
  viewport={{ once: false, amount: 0.2 }} // triggers when 30% of the element is visible
>
          <SkillBlock title="Languages">
            <IconItem icon={<FaJava />} label="Java" color="#f89820" />
            <IconItem icon={<SiPython />} label="Python" color="#3776AB" />
            <IconItem icon={<SiC />} label="C" color="#A8B9CC" />
            <IconItem icon={<SiCplusplus />} label="C++" color="#00599C" />
            <IconItem icon={<SiJavascript />} label="JavaScript" color="#F7DF1E" />
            <IconItem icon={<SiTypescript />} label="TypeScript" color="#3178C6" />
            <IconItem icon={<SiR />} label="R" color="#276DC3" />
            <IconItem icon={<SiHtml5 />} label="HTML" color="#E34F26" />
            <IconItem icon={<SiCss3 />} label="CSS" color="#1572B6" />
            <IconItem icon={<SiMysql />} label="SQL" color="#4479A1" />
          </SkillBlock>
</motion.div>
<motion.div
  initial={{ x: 200, opacity: 0 }}
  whileInView={{ x: 0, opacity: 1 }}
  transition={{ duration: 1.2, ease: "easeOut" }}
  viewport={{ once: false, amount: 0.2 }} // triggers when 30% of the element is visible
>
          <SkillBlock title="Frameworks & Tools">
            <IconItem icon={<SiReact />} label="React" color="#61DBFB" />
            <IconItem icon={<SiRedux />} label="Redux" color="#764ABC" />
            <IconItem icon={<SiNodedotjs />} label="Node.js" color="#68A063" />
            <IconItem icon={<SiJest />} label="Jest" color="#C21325" />
            
            <IconItem icon={<SiSpringboot />} label="Spring Boot" color="#6DB33F" />
            
            <IconItem icon={<SiGit />} label="Git" color="#F05032" />
            <IconItem icon={<SiGithub />} label="GitHub" color="#FFFFFF" />
            <IconItem icon={<SiDocker />} label="Docker" color="#0db7ed" />
            <IconItem icon={<SiAndroidstudio />} label="Android Studio" color="#3DDC84" />
            <IconItem icon={<SiFigma />} label="Figma" color="#F24E1E" />
            <IconItem icon={<SiTailwindcss />} label="Tailwind" color="#38BDF8" />
            <IconItem icon={<SiFramer />} label="Framer Motion" color="#0055FF" />
            <IconItem icon={<SiPostman />} label="Postman" color="#FF6C37" />
            <IconItem icon={<SiAppium />} label="Appium" color="#00A6A6" />
            <IconItem icon={<SiApachespark />} label="Spark" color="#E25A1C" />
          </SkillBlock>
          </motion.div>
          <motion.div
  initial={{ y: 200, opacity: 0 }}
  whileInView={{ y: 0, opacity: 1 }}
  transition={{ duration: 1.2, ease: "easeOut" }}
  viewport={{ once: false, amount: 0.2 }} // triggers when 30% of the element is visible
>

          <SkillBlock title="Cloud & ML">
            <IconItem icon={<VscAzure />} label="Azure" color="#0078D4" />
            <IconItem icon={<SiMongodb />} label="MongoDB" color="#47A248" />
            <IconItem icon={<SiPostgresql />} label="PostgreSQL" color="#336791" />
            <IconItem icon={<SiFirebase />} label="Firebase" color="#FFA000" />
            <IconItem icon={<SiNumpy />} label="NumPy" color="#013243" />
            <IconItem icon={<SiPandas />} label="Pandas" color="#150458" />
            <IconItem icon={<SiOpencv />} label="OpenCV" color="#5C3EE8" />
            <IconItem icon={<SiTensorflow />} label="TensorFlow" color="#FF6F00" />
            <IconItem icon={<SiPytorch />} label="PyTorch" color="#EE4C2C" />
            <IconItem icon={<SiOpenaigym />} label="Open3D" color="#0081A7" />
          </SkillBlock>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
