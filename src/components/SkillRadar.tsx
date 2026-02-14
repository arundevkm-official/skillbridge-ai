'use client';

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';
import { motion } from 'framer-motion';

// Mock data structure - eventually this comes from API
const data = [
  { subject: 'Frontend', A: 120, B: 110, fullMark: 150 },
  { subject: 'Backend', A: 98, B: 130, fullMark: 150 },
  { subject: 'DevOps', A: 86, B: 130, fullMark: 150 },
  { subject: 'Design', A: 99, B: 100, fullMark: 150 },
  { subject: 'Algorithms', A: 85, B: 90, fullMark: 150 },
  { subject: 'Soft Skills', A: 65, B: 85, fullMark: 150 },
];

export function SkillRadar() {
  return (
    <div className="w-full h-[400px] bg-zinc-900/50 rounded-2xl border border-zinc-800 p-4">
      <h3 className="text-lg font-semibold mb-4 text-center">Market Utility Score</h3>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#3f3f46" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#a1a1aa' }} />
          <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
          <Radar
            name="Your Skills"
            dataKey="A"
            stroke="#8b5cf6"
            strokeWidth={3}
            fill="#8b5cf6"
            fillOpacity={0.3}
          />
           <Radar
            name="Market Demand"
            dataKey="B"
            stroke="#3b82f6"
            strokeWidth={3}
            fill="#3b82f6"
            fillOpacity={0.1}
          />
          <Legend />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
