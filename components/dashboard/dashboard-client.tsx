"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, AlertCircle, DollarSign, Zap } from "lucide-react"
import Link from "next/link"

interface User {
  id: string
  name: string
  email: string
  serviceNumber: string
}

export function DashboardClient() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(userData))
    setLoading(false)
  }, [router])

  if (loading) return <div className="max-w-6xl mx-auto px-4 py-12">Loading...</div>
  if (!user) return null

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome, {user.name}!</h1>
        <p className="text-gray-600">Manage your electricity bills and payments</p>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outstanding Bill</CardTitle>
            <AlertCircle className="w-4 h-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">₹2,500</div>
            <p className="text-xs text-gray-600">Due by Nov 15, 2024</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Last Month Usage</CardTitle>
            <Zap className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">450 kWh</div>
            <p className="text-xs text-gray-600">October 2024</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Paid</CardTitle>
            <DollarSign className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">₹6,700</div>
            <p className="text-xs text-gray-600">This year</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Service Number</CardTitle>
            <TrendingUp className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-sm">{user.serviceNumber}</div>
            <p className="text-xs text-gray-600">Account ID</p>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Pending Bill</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-gray-600">October 2024 Bill</p>
                <p className="text-3xl font-bold text-yellow-600">₹2,500</p>
                <p className="text-sm text-gray-600 mt-2">Due date: Nov 15, 2024</p>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700" asChild>
                <Link href="/dashboard/bills">View & Pay Bill</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
              <Link href="/dashboard/bills">View All Bills</Link>
            </Button>
            <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
              <Link href="/dashboard/pay-others-bill">Pay Someone Else's Bill</Link>
            </Button>
            <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
              <Link href="/dashboard/profile">Edit Profile</Link>
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-red-600 bg-transparent"
              onClick={() => {
                localStorage.removeItem("user")
                router.push("/login")
              }}
            >
              Logout
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Bills */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Bills</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { month: "October 2024", amount: 2500, status: "Pending", units: 450 },
              { month: "September 2024", amount: 2200, status: "Paid", units: 420 },
              { month: "August 2024", amount: 2800, status: "Paid", units: 480 },
            ].map((bill, index) => (
              <div key={index} className="flex items-center justify-between pb-4 border-b last:border-b-0">
                <div>
                  <p className="font-semibold">{bill.month}</p>
                  <p className="text-sm text-gray-600">{bill.units} kWh consumed</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-blue-600">₹{bill.amount}</p>
                  <span
                    className={`text-xs font-medium ${bill.status === "Paid" ? "text-green-600" : "text-yellow-600"}`}
                  >
                    {bill.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
