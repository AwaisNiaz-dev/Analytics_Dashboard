import React from 'react'
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, Tooltip, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface RadarChartDotsProps {
  data: Array<{ name: string; value: number }>
  title: string
}

export function RadarChartDots({ data, title }: RadarChartDotsProps) {
  const radarData = data.slice(0, 6).map((item, index) => ({
    subject: `Item ${index + 1}`,
    value: item.value,
    fullMark: 120,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart data={radarData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="subject" />
            <PolarRadiusAxis angle={90} domain={[0, 120]} />
            <Radar name="Performance" dataKey="value" stroke="#1e40af" fill="#3b82f6" fillOpacity={0.6} dot={{ fill: '#1e40af', r: 5 }} />
            <Tooltip />
            <Legend />
          </RadarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
