
import { Home, User, Settings, MessageCircle, Bell } from "lucide-react";
import { Dock, DockIcon } from "./Dock.tsx";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { MdEmail, MdPhone } from "react-icons/md";
import { PiFilePdfFill } from "react-icons/pi";
import { SiLeetcode } from "react-icons/si"; // Note: LeetCode logo from Simple Icons
import { FaHome } from "react-icons/fa";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export function DockDemo() {
  return (
    <div className="fixed bottom-4 opacity-100 left-1/2 -translate-x-1/2 z-50">
      <motion.div
  initial={{ y: 200, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 1.8, ease: "easeOut" }}
  className="flex-1 p-8 relative z-10 flex flex-col justify-center"
>
      <Dock
        direction="middle"
        className="opacity-100 bg-white/10 dark:bg-black/10 backdrop-blur-lg shadow-lg"
      >
        <a href="#home">
  <DockIcon>
    <FaHome className="text-teal-400 w-6 h-6" />
  </DockIcon>
</a>

<a href="/Sai_Nikhil_Tatavarthy_Resume.pdf" target="_blank" rel="noopener noreferrer">
  <DockIcon>
    <PiFilePdfFill className="text-yellow-500 w-6 h-6" />
  </DockIcon>
</a>


<a href="https://www.linkedin.com/in/sai-nikhil-tatavarthy">
        <DockIcon>
  <FaLinkedin className="text-[#0A66C2] w-6 h-6" />
</DockIcon>
</a>

<a href="mailto:nikilsai01@gmail.com">
<DockIcon>
  <MdEmail className="text-red-500 w-6 h-6" />
</DockIcon>
</a>

<a href="https://github.com/Nikhil9390/">
<DockIcon>
  <FaGithub className="text-white w-6 h-6" />
</DockIcon>
</a>

<a href="https://leetcode.com/u/nikilsai01/">

<DockIcon>
  <SiLeetcode className="text-orange-400 w-6 h-6" />
</DockIcon>
</a>

<a href="https://wa.me/919390995497">
<DockIcon>
  <FaWhatsapp className="text-green-500 w-6 h-6" />
</DockIcon>
</a>

      </Dock>
      </motion.div>
    </div>
  );
}
