import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Label, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface BarChartCustomProps {
  data: Array<{ name: string; sales: number; revenue: number }>
  title: string
}

export function BarChartCustom({ data, title }: BarChartCustomProps) {
  const renderCustomLabel = (props: any) => {
    const { x, y, width, height, value } = props
    const isPositive = value >= 0
    return (
      <text
        x={x + width / 2}
        y={isPositive ? y - 5 : y + height + 15}
        fill="#1e40af"
        textAnchor="middle"
        fontSize={12}
        fontWeight="bold"
      >
        ${value.toLocaleString()}
      </text>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name">
              <Label value="Time Period" position="bottom" offset={10} />
            </XAxis>
            <YAxis>
              <Label value="Amount ($)" angle={-90} position="insideLeft" />
            </YAxis>
            <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
            <Legend />
            <Bar dataKey="sales" fill="#1e40af" label={renderCustomLabel} />
            <Bar dataKey="revenue" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
