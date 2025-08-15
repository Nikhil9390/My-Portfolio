import React from 'react'
import { SplineSceneBasic } from './demo.tsx'
import Test from './Test.tsx'
import { Spotlight } from './components/ui/spotlight.tsx'
import { DockDemo } from './components/ui/DockDemo.tsx'
import { Header } from './components/ui/Header.tsx'
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
    <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#1f1f1f",
            color: "#fff",
            border: "1px solid #333",
          },
          success: {
            iconTheme: {
              primary: "#22c55e", // emerald
              secondary: "#1f1f1f",
            },
          },
          error: {
            iconTheme: {
              primary: "#ef4444", // red
              secondary: "#1f1f1f",
            },
          },
        }}
      />
    <Header/>
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <SplineSceneBasic/>
      <DockDemo/>

    </div>
    </>
  )
}

export default App
