import React from 'react'
import Image from "next/image"
import { Mogra, Oswald } from "next/font/google"

// same fonts used across the rest of the dashboard
// sora -> Mogra (headings), inter -> Oswald (body)
const sora = Mogra({ subsets: ["latin"], weight: "400", variable: "--font-display" })
const inter = Oswald({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-body" })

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