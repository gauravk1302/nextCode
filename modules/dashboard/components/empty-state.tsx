import React from 'react'
import Image from "next/image"
import { Sora, Inter } from "next/font/google"

// same fonts used across the rest of the dashboard
const sora = Sora({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-display" })
const inter = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-body" })

const EmptyState = () => {
  return (
    <div className={`${sora.variable} ${inter.variable} ${inter.className} flex flex-col items-center justify-center py-16`}>
      <Image
        src="/empty-state.svg"
        alt="No projects"
        width={192}
        height={192}
        className="w-48 h-48 mb-4"
      />
      <h2 className={`${sora.className} text-xl font-semibold text-gray-500`}>No projects found</h2>
      <p className="text-gray-400">Create a new project to get started!</p>
    </div>
  )
}

export default EmptyState