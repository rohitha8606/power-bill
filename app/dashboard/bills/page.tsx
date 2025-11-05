"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Eye } from "lucide-react"

interface Bill {
  id: string
  month: string
  amount: number
  units: number
  dueDate: string
  status: "pending" | "paid"
}

export default function BillsPage() {
  const [bills, setBills] = useState<Bill[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}")
    if (!user.id) {
      window.location.href = "/login"
      return
    }

    const mockBills: Bill[] = [
      { id: "1", month: "October 2024", amount: 2500, units: 450, dueDate: "2024-11-15", status: "pending" },
      { id: "2", month: "September 2024", amount: 2200, units: 420, dueDate: "2024-10-15", status: "paid" },
      { id: "3", month: "August 2024", amount: 2800, units: 480, dueDate: "2024-09-15", status: "paid" },
      { id: "4", month: "July 2024", amount: 3100, units: 520, dueDate: "2024-08-15", status: "paid" },
    ]
    setBills(mockBills)
    setLoading(false)
  }, [])

  if (loading) return <div className="max-w-6xl mx-auto px-4 py-12">Loading...</div>

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Your Bills</h1>

      <div className="space-y-4">
        {bills.map((bill) => (
          <Card key={bill.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{bill.month}</h3>
                  <p className="text-sm text-gray-600">Units consumed: {bill.units} kWh</p>
                  <p className="text-sm text-gray-600">Due: {new Date(bill.dueDate).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">₹{bill.amount}</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      bill.status === "paid" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {bill.status === "paid" ? "Paid" : "Pending"}
                  </span>
                </div>
                <div className="flex gap-2 ml-6">
                  <Link href={`/dashboard/bills/${bill.id}`}>
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4" /> View
                    </Button>
                  </Link>
                  {bill.status === "pending" && (
                    <Link href={`/dashboard/payment/${bill.id}`}>
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        Pay Now
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
