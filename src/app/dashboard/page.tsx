'use client';

import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { UploadZone } from '@/components/UploadZone';
import { SkillRadar } from '@/components/SkillRadar';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  const [analysis, setAnalysis] = useState<any>(null);

  return (
    <main className="min-h-screen bg-background pb-20">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-24 space-y-8">
        
        {/* Header */}
        <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">Career Dashboard</h1>
            <p className="text-zinc-400">Analyze your resume against live job market data.</p>
        </div>

        {/* State 1: Upload */}
        {!analysis && (
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-10"
            >
                <UploadZone onAnalyzeComplete={setAnalysis} />
            </motion.div>
        )}

        {/* State 2: Results */}
        {analysis && (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
                {/* Score Card */}
                <div className="md:col-span-1 space-y-6">
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-purple-500/20">
                        <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Match Score</h3>
                        <div className="mt-4 flex items-end gap-2">
                            <span className="text-6xl font-bold text-white">{analysis.analysis.matchScore}</span>
                            <span className="text-xl text-zinc-500 mb-2">/ 100</span>
                        </div>
                        <div className="mt-4 h-2 bg-zinc-800 rounded-full overflow-hidden">
                            <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${analysis.analysis.matchScore}%` }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className="h-full bg-gradient-to-r from-blue-500 to-purple-500" 
                            />
                        </div>
                    </div>

                    <SkillRadar />
                </div>

                {/* Gap Analysis & Plan */}
                <div className="md:col-span-2 space-y-6">
                    <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                        <h3 className="text-lg font-semibold mb-4">Missing Key Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {analysis.analysis.missingSkills.map((skill: string, i: number) => (
                                <span key={i} className="px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 text-sm">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                         <h3 className="text-lg font-semibold mb-4">Recommended Sprint Plan</h3>
                         <div className="space-y-4">
                            {analysis.analysis.recommendedPlan.map((step: string, i: number) => (
                                <div key={i} className="flex gap-4 p-4 rounded-xl bg-black/20 hover:bg-black/40 transition-colors border border-zinc-800/50">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-sm">
                                        {i + 1}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm md:text-base text-zinc-200">{step}</p>
                                    </div>
                                    <Button size="sm" variant="ghost" className="shrink-0">
                                        Start <ArrowRight className="w-4 h-4 ml-1" />
                                    </Button>
                                </div>
                            ))}
                         </div>
                    </div>
                </div>

                {/* Live Job Matches */}
                <div className="md:col-span-3 mt-8">
                    <h3 className="text-xl font-bold mb-4">Top Matched Jobs</h3>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {analysis.jobs.map((job: any) => (
                            <div key={job.job_id} className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/30 hover:bg-zinc-900/50 transition-colors">
                                <h4 className="font-bold text-lg truncate">{job.job_title}</h4>
                                <p className="text-zinc-400 text-sm">{job.employer_name}</p>
                                <div className="mt-4 flex justify-between items-center">
                                    <span className="text-xs text-zinc-500">{job.job_city}, {job.job_state}</span>
                                    <Button size="sm" variant="outline">Apply</Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </motion.div>
        )}
      </div>
    </main>
  );
}
