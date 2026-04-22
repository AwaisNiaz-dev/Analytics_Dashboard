import React from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface AreaChartInteractiveProps {
  data: Array<{ name: string; sales: number; purchase: number; revenue: number }>
  title: string
}

export function AreaChartInteractive({ data, title }: AreaChartInteractiveProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
            <Legend />
            <Area type="monotone" dataKey="sales" stroke="#1e40af" fill="#93c5fd" />
            <Area type="monotone" dataKey="purchase" stroke="#0f172a" fill="#64748b" opacity={0.5} />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
