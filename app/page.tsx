'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { PRODUCTS } from '@/lib/data'
import Link from 'next/link'
import { ChevronRight, BarChart3, TrendingUp, PieChart, Zap } from 'lucide-react'

export default function LandingPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-6xl font-bold text-blue-900 mb-4">
              Sales Analytics Dashboard
            </h1>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              Real-time insights into your sales, expenses, and inventory. Make data-driven
              decisions with our advanced analytics platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Link href="/signup">Get Started</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-blue-600 text-blue-600 hover:bg-blue-50"
              >
                <Link href="/login">Sign In</Link>
              </Button>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-4 gap-4 mt-12">
            <Card>
              <CardHeader className="pb-3">
                <BarChart3 className="w-8 h-8 text-blue-600 mb-2" />
                <CardTitle className="text-lg">Advanced Charts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  12+ interactive chart types for comprehensive analysis
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <TrendingUp className="w-8 h-8 text-blue-600 mb-2" />
                <CardTitle className="text-lg">Real-time Data</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Live updates on sales, expenses and inventory metrics
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <PieChart className="w-8 h-8 text-blue-600 mb-2" />
                <CardTitle className="text-lg">Smart Filters</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Filter by region, time period, and products instantly
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <Zap className="w-8 h-8 text-blue-600 mb-2" />
                <CardTitle className="text-lg">Fast Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Lightning-fast performance for seamless experience
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6 text-center">
            About Us
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Sales Analytics Dashboard is a cutting-edge platform designed to help businesses
                understand their sales performance at a glance. With support for multiple regions
                and product lines, our dashboard provides the insights you need to make informed
                decisions.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Our platform supports sales data from Pakistan, USA, Canada, Saudi Arabia, and
                Dubai, with comprehensive tracking for seven key products across multiple
                time periods.
              </p>
              <Button variant="outline" className="border-blue-600 text-blue-600">
                Learn More <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-blue-50 p-8 rounded-lg">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">
                    5+
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-900">Global Regions</h4>
                    <p className="text-sm text-gray-600">Covering major markets worldwide</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">
                    7+
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-900">Product Tracking</h4>
                    <p className="text-sm text-gray-600">Monitor diverse product lines</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">
                    12+
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-900">Chart Types</h4>
                    <p className="text-sm text-gray-600">Visualize data comprehensively</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">
            Tracked Products
          </h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            {PRODUCTS.map(product => (
              <Card key={product} className="hover:shadow-lg transition">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                    <BarChart3 className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-blue-900">{product}</h3>
                  <p className="text-sm text-gray-600 mt-2">
                    Real-time analytics and performance tracking
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-blue-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">
            Contact Us
          </h2>
          <Card>
            <CardHeader>
              <CardTitle>Get in Touch</CardTitle>
              <CardDescription>
                Have a question? We&apos;d love to hear from you.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Your message..."
                    rows={4}
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                  Send Message
                </Button>
                {submitted && (
                  <p className="text-green-600 text-center text-sm">
                    Thank you! Your message has been sent.
                  </p>
                )}
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
