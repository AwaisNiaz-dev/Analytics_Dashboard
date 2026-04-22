"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { KPICards } from "@/components/kpi-cards";
import {
  REGIONS,
  generateSalesData,
  generateProductData,
  getKPIData,
  generateBubbleData,
} from "@/lib/data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";

// Import chart components (will create them next)
// import { PieChartComponent } from '@/components/charts/pie-chart'
// import { AreaChartStacked } from '@/components/charts/area-chart-stacked'
import { BubbleChartComponent } from "@/components/charts/bubble-chart";
import { AreaChartInteractive } from "@/components/charts/area-chart-interactive";
import { LineChartInteractive } from "@/components/charts/line-chart-interactive";
import { LineChartLabel } from "@/components/charts/line-chart-label";
import { PieChartLabel } from "@/components/charts/pie-chart-label";
import { RadarChartDots } from "@/components/charts/radar-chart-dots";
import { RadialChartLabel } from "@/components/charts/radial-chart-label";
import { BarChartCustom } from "@/components/charts/bar-chart-custom";
import { BarChartNegative } from "@/components/charts/bar-chart-negative";
import { TooltipLineIndicator } from "@/components/charts/tooltip-line-indicator";

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [selectedRegion, setSelectedRegion] = useState<string>("Pakistan");
  const [selectedPeriod, setSelectedPeriod] = useState<
    "year" | "month" | "week" | "day" | "hour"
  >("month");
  const [kpiData, setKpiData] = useState({
    purchase: 0,
    sales: 0,
    expense: 0,
    inventory: 0,
  });
  const [salesData, setSalesData] = useState([]);
  const [productData, setProductData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Check authentication
  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  // Load data when region or period changes
  useEffect(() => {
    setLoading(true);
    try {
      const kpi = getKPIData(selectedRegion);
      const sales = generateSalesData(selectedPeriod, selectedRegion);
      const products = generateProductData(selectedPeriod, selectedRegion);

      setKpiData(kpi);
      setSalesData(sales);
      setProductData(products);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  }, [selectedRegion, selectedPeriod]);

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <DashboardSidebar
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed} // ← Yeh line add karein
      />

      {/* Main Content */}
      <main
        className={`transition-all duration-300 min-h-screen bg-gray-50 
    p-4 md:p-8 
    ${sidebarCollapsed ? "md:ml-20" : "md:ml-64"}`} // collapsed = 20 (icons only)
      >
        {/* Header */}
        {/* <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome, {user.name}
          </h1>
          <p className="text-gray-600">Real-time sales analytics and insights</p>
        </div> */}

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Region
            </label>
            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger className="w-full bg-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {REGIONS.map((region) => (
                  <SelectItem key={region} value={region}>
                    {region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time Period
            </label>
            <Select
              value={selectedPeriod}
              onValueChange={(value: any) => setSelectedPeriod(value)}
            >
              <SelectTrigger className="w-full bg-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="year">Year</SelectItem>
                <SelectItem value="month">Month</SelectItem>
                <SelectItem value="week">Week</SelectItem>
                <SelectItem value="day">Day</SelectItem>
                <SelectItem value="hour">Hour</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* KPI Cards */}
        {/* {!loading && <KPICards {...kpiData} />} */}

        {/* Charts Grid */}
        <div className="space-y-8">
          {/* Row 3: Interactive charts */}
          {/* <div className="grid md:grid-cols-2 gap-6"> */}
          <div className="flex flex-col gap-6">
            <LineChartInteractive
              data={salesData}
              title="Interactive Line Chart"
            />
            <LineChartLabel data={salesData} title="Sales Trend with Labels" />
          </div>
        </div>
      </main>
    </div>
  );
}
