'use client'

import { SplineScene } from "./components/ui/splite.tsx"
import { Card } from "./components/ui/card.tsx"
import { Spotlight } from "./components/ui/spotlight.tsx"
import Test from "./Test.tsx"
import { HyperText } from "./components/ui/HyperText.tsx"
import { TypingAnimation } from "./components/ui/TypingAnimation.tsx"
import { Dock } from "./components/ui/Dock.tsx"
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Loader } from "./components/ui/Loader.tsx"
import HighlightButton from "./components/ui/HighlightButton.tsx"
import { MacbookScroll } from "./components/ui/MacbookScroll.tsx"
import Skills from "./components/ui/Skills.tsx"
import './App.css'
import { TimelineDemoExp } from "./components/ui/TimelineDemoExp.tsx"
import { TimelineDemoEdu } from "./components/ui/TimelineDemoEdu.tsx"
import { AnimatedPinDemo } from "./components/ui/AnimatedPinDemo.tsx"

export function SplineSceneBasic() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 2000); // Simulate load time (can improve with real event hooks)
    return () => clearTimeout(timeout);
  }, []);

  if (loading) return <Loader />;

  return (
    <Card id="home" className="w-full min-h-screen bg-black/[0.96] relative overflow-hidden">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
      />
      <div className="flex flex-col md:flex-row h-full">
        {/* Left content */}
        <div className="w-full md:w-1/2 p-6 md:p-8 relative z-10 flex flex-col justify-center">

        <motion.div
  initial={{ y: -200, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 1.2, ease: "easeOut" }}>
          <p className="pt-6 text-4xl md:text-6xl font-bold">
            <TypingAnimation>Hi, I'm </TypingAnimation>
          </p>
          
          <h1 className=" text-4xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
            Sai Nikhil Tatavarthy
          </h1>
          
          <p className="pt-5 mt-4 text-neutral-300 max-w-lg">
            <HyperText>Software Developer | AI Enthusiast</HyperText>
          </p>
            </motion.div>
          <div className="pt-20">

          </div>
          <motion.div
  initial={{ x: -200, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  transition={{ duration: 1.2, ease: "easeOut" }}>


          <p className="text-lg md:text-2xl leading-relaxed text-neutral-300">
  I'm a <span className="text-cyan-400 font-medium">Software Developer</span> passionate about building
  modern, efficient, and scalable applications. My expertise spans 
  <span className="text-purple-400 font-semibold"> Machine Learning</span>, 
  <span className="text-green-400 font-semibold"> Full-Stack Development</span>, and 
  <span className="text-pink-400 font-semibold"> Mobile (Android)</span> engineering. I love working with 
  <span className="text-blue-400"> React</span>, <span className="text-yellow-400">Node.js</span>, and 
  <span className="text-red-400"> React Native</span> to craft fast, user - focused experiences - all backed by seamless cloud integration and clean design.
</p>
    

    
        </motion.div>
        <motion.div
  initial={{ y: 200, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 1.2, ease: "easeOut" }}>
        <div className="pt-8 flex justify-start md:justify-center">
  <HighlightButton />
</div>
</motion.div>
        </div>

        {/* Right content */}
        <div className="w-full md:w-1/2 h-[350px] md:h-[950px] relative">
  <SplineScene 
    scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
    className="w-full h-full"
  />
</div>

      </div>
      <Skills id="skills" />
   <TimelineDemoExp/>
   <TimelineDemoEdu/>
   <AnimatedPinDemo/>
   <MacbookScroll/>
   
   {/* <div className="pt-50">

   </div> */}
    </Card>
  )
}