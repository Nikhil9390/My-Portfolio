"use client";
import React from "react";
import { PinContainer } from "./3DPin.tsx";
import { TypingAnimation } from "./TypingAnimation.tsx";
import AutoImageSlider from "./AutoImagesSlider.tsx";
import { motion } from "framer-motion";

export function AnimatedPinDemo() {
  return (
    <>
      <p className="pl-5 pt-5 text-4xl md:text-6xl font-bold">
        <TypingAnimation>Projects</TypingAnimation>
      </p>

      

     <div className="w-full px-4 py-16 flex flex-wrap justify-center gap-10 bg-black">
        {/* ADAS Project */}
        {/* <motion.div
          initial={{ y: 200, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.2 }} // triggers when 30% of the element is visible
        > */}
        <PinContainer
  title="ADAS Scene Understanding"
  href="https://github.com/Nikhil9390/RealTime-3DSceneUnderstanding-ADAS"
>
  <div className="relative w-[20rem] h-[20rem] flex flex-col overflow-hidden rounded-lg bg-black border border-slate-600">
    {/* Fixed-height image section */}
    <div className="h-40 w-full">
      <AutoImageSlider
        images={["project1-1.png", "project1-2.png", "project1-3.png"]}
        interval={2000}
      />
    </div>

    {/* Content below image */}
    <div className="p-4 text-white flex flex-col justify-between flex-grow">
      <div>
        <h3 className="text-lg font-bold">ADAS Scene Understanding</h3>
        <p className="text-sm mt-1">
          3D vehicle detection, lane segmentation & BEV using monocular input.
        </p>
      </div>
      <p className="text-xs text-cyan-400 mt-2">
        OpenCV · Pytorch3D · YOLO · MiDas · SMPL · Opens3D · CUDA · HPC
      </p>
    </div>
  </div>
</PinContainer>
{/* </motion.div> */}


        {/* BigMart Sales Prediction */}
        {/* <motion.div
          initial={{ y: 200, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.2 }} // triggers when 30% of the element is visible
        > */}
        <PinContainer
          title="Sales Prediction"
          href="https://github.com/Nikhil9390/BigMart-Sales-Prediction"
        >
              <div className="relative w-[20rem] h-[20rem] flex flex-col overflow-hidden rounded-lg bg-black border border-slate-600">
               <div className="h-40 w-full">
            <AutoImageSlider
              images={[
                "project2-1.png",
                "project2-4.png",
                "project2-3.png",
                "project2-2.png",
              ]}
              interval={2000}
            />
            </div>
            <div className="p-4 text-white flex flex-col justify-between flex-grow">
      <div>
              <h3 className="text-lg font-bold">BigMart Sales Prediction</h3>
              <p className="text-sm mt-1">
                ML model for sales forecasting using regression & feature engineering.
              </p>
              </div>
              <p className="text-xs text-orange-400 mt-1">
                Python · Django · Chart.JS · Machine Learning · React
              </p>
            </div>
          </div>
        </PinContainer>
        {/* </motion.div> */}

        {/* Pintos OS Kernel */}
        {/* <motion.div
          initial={{ y: 200, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.2 }} // triggers when 30% of the element is visible
        > */}
        <PinContainer
          title="Pintos OS"
          href="https://github.com/Nikhil9390/Pintos"
        >
              <div className="relative w-[20rem] h-[20rem] flex flex-col overflow-hidden rounded-lg bg-black border border-slate-600">
             <div className="h-40 w-full">
               <AutoImageSlider
              images={[
                "project3-2.png",
              ]}
              interval={4000}
            />
             </div>
            <div className="p-4 text-white flex flex-col justify-between flex-grow">
      <div>
        <h3 className="text-lg font-bold">Pintos OS Kernel</h3>
              <ul className="text-sm mt-1 list-disc list-inside">
                <li>Alarm Clock & Priority Scheduling</li>
                <li>MLFQ Scheduler & Arg Passing</li>
                <li>System Calls & Termination</li>
              </ul>
              </div>
              <p className="text-xs text-emerald-400 mt-1">
              C, Thread Synchronization, Process Scheduling (Round-Robin) 
              </p>
            </div>
            
          </div>
        </PinContainer>
        {/* </motion.div> */}
      </div>
    </>
  );
}
