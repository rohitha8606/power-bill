"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function BillDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
    } else {
      setUser(JSON.parse(userData))
    }
  }, [router])

  if (!user) return null

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Button variant="ghost" onClick={() => router.back()} className="mb-4">
        ← Back
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Bill Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-gray-600">Service Number</p>
              <p className="text-2xl font-bold">{user.serviceNumber}</p>
            </div>
            <div>
              <p className="text-gray-600">Consumer Name</p>
              <p className="text-2xl font-bold">{user.name}</p>
            </div>
            <div>
              <p className="text-gray-600">Billing Period</p>
              <p className="text-2xl font-bold">October 2024</p>
            </div>
            <div>
              <p className="text-gray-600">Bill Amount</p>
              <p className="text-2xl font-bold text-blue-600">₹2,500</p>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="font-semibold mb-4">Bill Breakdown</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Units Consumed (450 kWh @ ₹8.5/unit)</span>
                <span className="font-semibold">₹3,825</span>
              </div>
              <div className="flex justify-between">
                <span>Fixed Charges</span>
                <span className="font-semibold">₹200</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes & Levies</span>
                <span className="font-semibold">₹475</span>
              </div>
              <div className="flex justify-between border-t pt-3">
                <span className="font-bold">Total Amount Due</span>
                <span className="font-bold text-blue-600">₹2,500</span>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <Button className="flex-1 bg-blue-600 hover:bg-blue-700" asChild>
              <Link href={`/dashboard/payment/${params.id}`}>Pay Bill</Link>
            </Button>
            <Button variant="outline" className="flex-1 bg-transparent">
              Download PDF
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
