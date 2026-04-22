import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Cell, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface BarChartNegativeProps {
  data: Array<{ name: string; sales: number; expense: number }>
  title: string
}

export function BarChartNegative({ data, title }: BarChartNegativeProps) {
  // Transform data to show negative values for expenses
  const transformedData = data.map(item => ({
    name: item.name,
    sales: item.sales,
    expense: -item.expense,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={transformedData} layout="vertical" margin={{ top: 5, right: 30, left: 80, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" width={70} />
            <Tooltip formatter={(value) => `$${Math.abs(value).toLocaleString()}`} />
            <Legend />
            <Bar dataKey="sales" fill="#10b981" />
            <Bar dataKey="expense" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
