export const PRODUCTS = [
  'Dell Laptop',
  'Apple Laptop',
  'Handsfree Ronin',
  'AirBuds Apple',
  'Mouse A4Tech',
  'Keyboard Dell',
  'Samsung LED',
]

export const REGIONS = [
  'Pakistan',
  'USA',
  'Canada',
  'Saudi Arabia',
  'Dubai',
]

export type TimePeriod = 'year' | 'month' | 'week' | 'day' | 'hour'

// Generate mock sales data
export function generateSalesData(period: TimePeriod, region: string) {
  const getDataPoints = () => {
    switch (period) {
      case 'year':
        return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      case 'month':
        return Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`)
      case 'week':
        return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      case 'day':
        return Array.from({ length: 24 }, (_, i) => `${i}:00`)
      case 'hour':
        return Array.from({ length: 60 }, (_, i) => `${i}min`)
    }
  }

  const points = getDataPoints()
  const baseMultiplier = REGIONS.indexOf(region) + 1

  return points.map((label, index) => ({
    name: label,
    sales: Math.floor(Math.random() * 5000 * baseMultiplier) + 1000,
    purchase: Math.floor(Math.random() * 4000 * baseMultiplier) + 800,
    expense: Math.floor(Math.random() * 3000 * baseMultiplier) + 500,
    revenue: Math.floor(Math.random() * 3500 * baseMultiplier) + 1200,
  }))
}

// Generate pie chart data by product
export function generateProductData(period: TimePeriod, region: string) {
  const baseMultiplier = REGIONS.indexOf(region) + 1

  return PRODUCTS.map(product => ({
    name: product,
    value: Math.floor(Math.random() * 8000 * baseMultiplier) + 2000,
  }))
}

// Generate KPI cards data
export function getKPIData(region: string) {
  const baseMultiplier = REGIONS.indexOf(region) + 1

  return {
    purchase: Math.floor(Math.random() * 50000 * baseMultiplier) + 15000,
    sales: Math.floor(Math.random() * 80000 * baseMultiplier) + 25000,
    expense: Math.floor(Math.random() * 30000 * baseMultiplier) + 8000,
    inventory: Math.floor(Math.random() * 2000 * baseMultiplier) + 500,
  }
}

// Generate bubble chart data
export function generateBubbleData(period: TimePeriod, region: string) {
  const baseMultiplier = REGIONS.indexOf(region) + 1
  
  return PRODUCTS.map((product, idx) => ({
    x: Math.floor(Math.random() * 100 * baseMultiplier) + 20,
    y: Math.floor(Math.random() * 100 * baseMultiplier) + 20,
    z: Math.floor(Math.random() * 5000 * baseMultiplier) + 1000,
    name: product,
  }))
}

// Generate radar chart data
export function generateRadarData(region: string) {
  const baseMultiplier = REGIONS.indexOf(region) + 1

  return [
    {
      subject: 'Sales',
      value: Math.floor(Math.random() * 100 * baseMultiplier) + 50,
    },
    {
      subject: 'Marketing',
      value: Math.floor(Math.random() * 100 * baseMultiplier) + 40,
    },
    {
      subject: 'Development',
      value: Math.floor(Math.random() * 100 * baseMultiplier) + 60,
    },
    {
      subject: 'Customer',
      value: Math.floor(Math.random() * 100 * baseMultiplier) + 55,
    },
    {
      subject: 'Info',
      value: Math.floor(Math.random() * 100 * baseMultiplier) + 45,
    },
    {
      subject: 'Deployment',
      value: Math.floor(Math.random() * 100 * baseMultiplier) + 50,
    },
  ]
}
