import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ShoppingCart, TrendingUp, DollarSign, Package } from 'lucide-react'

interface KPICardsProps {
  purchase: number
  sales: number
  expense: number
  inventory: number
}

export function KPICards({ purchase, sales, expense, inventory }: KPICardsProps) {
  const cards = [
    {
      title: 'Purchase',
      value: `$${purchase.toLocaleString()}`,
      icon: ShoppingCart,
      color: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      title: 'Sales',
      value: `$${sales.toLocaleString()}`,
      icon: TrendingUp,
      color: 'bg-green-50',
      iconColor: 'text-green-600',
    },
    {
      title: 'Expense',
      value: `$${expense.toLocaleString()}`,
      icon: DollarSign,
      color: 'bg-red-50',
      iconColor: 'text-red-600',
    },
    {
      title: 'Inventory Stock',
      value: inventory.toLocaleString(),
      icon: Package,
      color: 'bg-purple-50',
      iconColor: 'text-purple-600',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card, index) => {
        const Icon = card.icon
        return (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader className={`pb-2 ${card.color}`}>
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-gray-700">
                  {card.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${card.color}`}>
                  <Icon className={`w-5 h-5 ${card.iconColor}`} />
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-2xl font-bold text-gray-900">{card.value}</p>
              <p className="text-xs text-gray-500 mt-1">Current period</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
