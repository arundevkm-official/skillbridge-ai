'use client';

import Link from 'next/link';
import { Button } from './ui/button';
import { motion } from 'framer-motion';

export function Navbar() {
  return (
    <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50"
    >
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link className="flex items-center gap-2 font-bold text-xl tracking-tighter" href="/">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                SkillBridge AI
            </span>
        </Link>
        <div className="flex gap-4">
            <Link href="/login">
                <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/dashboard">
                <Button variant="premium">Get Started</Button>
            </Link>
        </div>
      </div>
    </motion.nav>
  );
}
