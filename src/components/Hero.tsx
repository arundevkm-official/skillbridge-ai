'use client';

import { Button } from './ui/button';
import { motion } from 'framer-motion';
import { ArrowRight, Upload, Sparkles } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-background">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      <div className="absolute top-0 flex items-center justify-center w-full h-full">
         <div className="w-[800px] h-[500px] bg-purple-500/10 rounded-full blur-[100px] animate-pulse" />
      </div>

      <div className="container px-4 md:px-6 relative z-10 flex flex-col items-center text-center space-y-8">
        
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-sm text-purple-300"
        >
            <Sparkles className="mr-2 h-4 w-4" />
            <span>AI-Powered Career Accelerator</span>
        </motion.div>

        <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl max-w-4xl"
        >
          Bridge the Gap Between <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">
            Your Resume & Your Dream Job
          </span>
        </motion.h1>

        <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-[700px] text-zinc-400 md:text-xl"
        >
          Stop guessing why you're getting rejected. Our AI analyzes your local job market, finds your skill gaps, and builds a custom curriculum to get you hired.
        </motion.p>

        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
        >
            <Link href="/dashboard">
                <Button size="lg" variant="premium" className="h-14 px-8 text-lg gap-2">
                    <Upload className="w-5 h-5" />
                    Analyze My Resume
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
            </Link>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg">
                View Demo
            </Button>
        </motion.div>

      </div>
    </section>
  );
}
