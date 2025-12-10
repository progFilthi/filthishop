"use client"

import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { DollarSign, ShoppingBag, Users, Package } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { getOrderStats } from "@/lib/api/orders"
import { getProducts } from "@/lib/api/products"

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<{
    totalRevenue: number
    totalOrders: number
    activeProducts: number
    totalCustomers: number
  } | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const [orderStats, products] = await Promise.all([
          getOrderStats(),
          getProducts(),
        ])
        
        setStats({
          totalRevenue: orderStats.totalRevenue,
          totalOrders: orderStats.totalOrders,
          activeProducts: products.length,
          totalCustomers: 125, // Mock value
        })
      } catch (error) {
        console.error("Failed to fetch admin stats:", error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  const kpiCards = [
    {
      title: "Total Revenue",
      value: stats ? `$${stats.totalRevenue.toFixed(2)}` : "$0.00",
      icon: DollarSign,
      description: "+20.1% from last month",
    },
    {
      title: "Orders",
      value: stats ? stats.totalOrders.toString() : "0",
      icon: ShoppingBag,
      description: "+180.1% from last month",
    },
    {
      title: "Products",
      value: stats ? stats.activeProducts.toString() : "0",
      icon: Package,
      description: "+12 new added",
    },
    {
      title: "Active Customers",
      value: stats ? stats.totalCustomers.toString() : "0",
      icon: Users,
      description: "+19 since last hour",
    },
  ]

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold">Admin Overview</h1>
        <p className="text-muted-foreground mt-2">
          Store performance and key metrics.
        </p>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <Card key={i}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-4 rounded-full" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-16 mb-1" />
                  <Skeleton className="h-3 w-32" />
                </CardContent>
              </Card>
            ))
          : kpiCards.map((kpi, index) => (
              <motion.div
                key={kpi.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {kpi.title}
                    </CardTitle>
                    <kpi.icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{kpi.value}</div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {kpi.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
      </div>
    </div>
  )
}
