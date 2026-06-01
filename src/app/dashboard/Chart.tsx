'use client'

import { ComposedChart, Bar, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts'
import { DailyFitness } from '@/lib/google-fitness'

export default function FitnessChart({ data }: { data: DailyFitness[] }) {
  return (
    <div className="w-full h-80 mt-8">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="#222" vertical={false} />
          <XAxis dataKey="date" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
          
          <YAxis 
            yAxisId="left"
            stroke="#888" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
            tickFormatter={(val) => `${val}`} 
          />
          
          <YAxis 
            yAxisId="right"
            orientation="right"
            stroke="#ffaa00" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
          />

          <Tooltip 
            cursor={{ fill: '#111' }}
            contentStyle={{ backgroundColor: '#000', border: '1px solid #333', color: '#fff' }}
          />
          
          <Legend wrapperStyle={{ paddingTop: '20px' }} />

          <Bar yAxisId="left" dataKey="steps" fill="#ffffff" radius={[4, 4, 0, 0]} name="Steps" />
          <Line yAxisId="right" type="monotone" dataKey="calories" stroke="#ffaa00" strokeWidth={3} dot={{ r: 4 }} name="Calories (kcal)" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}
