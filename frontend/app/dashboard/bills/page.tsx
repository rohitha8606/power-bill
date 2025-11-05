"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"

interface Bill {
  id: string
  month: string
  amount: number
  status: "paid" | "pending"
  units: number
  dueDate: string
}

export default function BillsPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [bills, setBills] = useState<Bill[]>([])
  const [filterMonth, setFilterMonth] = useState("")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(userData))

    // Mock bills data
    const mockBills: Bill[] = [
      { id: "1", month: "October 2024", amount: 2500, status: "pending", units: 450, dueDate: "Nov 15" },
      { id: "2", month: "September 2024", amount: 2200, status: "paid", units: 420, dueDate: "Oct 15" },
      { id: "3", month: "August 2024", amount: 2800, status: "paid", units: 480, dueDate: "Sep 15" },
      { id: "4", month: "July 2024", amount: 2100, status: "paid", units: 400, dueDate: "Aug 15" },
    ]
    setBills(mockBills)
  }, [router])

  if (!user) return null

  const filteredBills = filterMonth
    ? bills.filter((b) => b.month.toLowerCase().includes(filterMonth.toLowerCase()))
    : bills

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Your Bills</h1>
      <p className="text-gray-600 mb-8">View and manage all your electricity bills</p>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Filter Bills</CardTitle>
        </CardHeader>
        <CardContent>
          <Input
            placeholder="Search by month (e.g., October, September)..."
            value={filterMonth}
            onChange={(e) => setFilterMonth(e.target.value)}
          />
        </CardContent>
      </Card>

      <div className="space-y-4">
        {filteredBills.map((bill) => (
          <Card key={bill.id}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{bill.month}</h3>
                  <p className="text-gray-600">{bill.units} kWh consumed</p>
                  <p className="text-sm text-gray-500">Due: {bill.dueDate}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-blue-600">₹{bill.amount}</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      bill.status === "paid" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {bill.status === "paid" ? "Paid" : "Pending"}
                  </span>
                  {bill.status === "pending" && (
                    <Button className="ml-4 bg-blue-600 hover:bg-blue-700" asChild>
                      <Link href={`/dashboard/payment/${bill.id}`}>Pay Now</Link>
                    </Button>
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
