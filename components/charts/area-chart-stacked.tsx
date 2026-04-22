import React from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface AreaChartStackedProps {
  data: Array<{ name: string; sales: number; expense: number }>
  title: string
}

export function AreaChartStacked({ data, title }: AreaChartStackedProps) {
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
            <Area type="monotone" dataKey="sales" stackId="1" stroke="#1e40af" fill="#3b82f6" />
            <Area type="monotone" dataKey="expense" stackId="1" stroke="#ef4444" fill="#f87171" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
