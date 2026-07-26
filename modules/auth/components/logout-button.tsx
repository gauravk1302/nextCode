import React from 'react'
import { LogoutButtonProps } from '../types'
import { useRouter } from 'next/navigation'
import { signOut } from 'next-auth/react';
import { Inter } from 'next/font/google'

// same font used across the rest of the app
const inter = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-body" })

const LogoutButton = ({children}:LogoutButtonProps) => {
    const router = useRouter();
    const onLogout = async()=>{
        await signOut()
        router.refresh()
    }
  return (
    <span className={`${inter.variable} ${inter.className} cursor-pointer`} onClick={onLogout}>
        {children}
    </span>
  )
}

export default LogoutButton