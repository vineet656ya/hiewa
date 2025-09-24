"use client"

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts"

interface MoodChartProps {
  data: { date: string; mood: number }[]
}

export function MoodChart({ data }: MoodChartProps) {
  const getColor = (mood: number) => {
    if (mood <= 3) return "#ef4444" // red
    if (mood <= 6) return "#f59e0b" // amber
    return "#10b981" // green
  }

  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#6b7280" }} />
          <YAxis domain={[0, 10]} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#6b7280" }} />
          <Bar dataKey="mood" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getColor(entry.mood)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
