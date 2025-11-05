"use client"

import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function BillDetailPage() {
  const params = useParams()
  const billId = params.id as string

  const billDetails = {
    id: billId,
    month: "October 2024",
    serviceNumber: "PWR-2024-001",
    consumerName: "John Doe",
    address: "123 Main Street, City",
    unitsConsumed: 450,
    ratePerUnit: 5.5,
    subtotal: 2475,
    tax: 25,
    totalAmount: 2500,
    billDate: "2024-11-01",
    dueDate: "2024-11-15",
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <Link href="/dashboard/bills">
        <Button variant="outline" className="mb-6 bg-transparent">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Bills
        </Button>
      </Link>

      <Card>
        <CardHeader>
          <CardTitle>Bill Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Header Info */}
          <div className="grid md:grid-cols-2 gap-4 pb-6 border-b">
            <div>
              <p className="text-sm text-gray-600">Billing Month</p>
              <p className="font-semibold">{billDetails.month}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Service Number</p>
              <p className="font-semibold">{billDetails.serviceNumber}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Consumer Name</p>
              <p className="font-semibold">{billDetails.consumerName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Address</p>
              <p className="font-semibold">{billDetails.address}</p>
            </div>
          </div>

          {/* Consumption Details */}
          <div>
            <h3 className="font-semibold mb-4">Consumption Details</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Units Consumed</span>
                <span className="font-semibold">{billDetails.unitsConsumed} kWh</span>
              </div>
              <div className="flex justify-between">
                <span>Rate per Unit</span>
                <span className="font-semibold">₹{billDetails.ratePerUnit}</span>
              </div>
            </div>
          </div>

          {/* Amount Breakdown */}
          <div className="bg-blue-50 p-4 rounded-lg space-y-3">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{billDetails.subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (1%)</span>
              <span>₹{billDetails.tax}</span>
            </div>
            <div className="border-t border-blue-200 pt-3 flex justify-between text-lg font-bold">
              <span>Total Amount Due</span>
              <span className="text-blue-600">₹{billDetails.totalAmount}</span>
            </div>
          </div>

          {/* Important Dates */}
          <div className="grid md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
            <div>
              <p className="text-sm text-gray-600">Bill Date</p>
              <p className="font-semibold">{new Date(billDetails.billDate).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Due Date</p>
              <p className="font-semibold text-red-600">{new Date(billDetails.dueDate).toLocaleDateString()}</p>
            </div>
          </div>

          <div className="flex gap-3 pt-6">
            <Button className="flex-1 bg-blue-600 hover:bg-blue-700" asChild>
              <Link href={`/dashboard/payment/${billId}`}>Pay Now</Link>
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
