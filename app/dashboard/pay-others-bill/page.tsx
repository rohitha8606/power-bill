"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AlertCircle, Search } from "lucide-react"
import Link from "next/link"

interface OthersBill {
  serviceNumber: string
  consumerName: string
  address: string
  amount: number
  units: number
  dueDate: string
  month: string
  id: string
}

const generateBillData = (serviceNumber: string): OthersBill => {
  // Generate consistent but pseudo-random data based on service number
  const hash = serviceNumber.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)

  const firstNames = ["Rajesh", "Priya", "Amit", "Anjali", "Vikram", "Neha", "Arjun", "Divya"]
  const lastNames = ["Kumar", "Singh", "Patel", "Sharma", "Gupta", "Reddy", "Nair", "Verma"]
  const cities = ["Delhi", "Mumbai", "Bangalore", "Hyderabad", "Chennai", "Pune", "Kolkata", "Ahmedabad"]
  const areas = [
    "Main Street",
    "Park Avenue",
    "Market Road",
    "Central Area",
    "North Zone",
    "South District",
    "East Wing",
    "West End",
  ]

  const consumerName = `${firstNames[hash % firstNames.length]} ${lastNames[(hash + 1) % lastNames.length]}`
  const city = cities[hash % cities.length]
  const area = areas[(hash + 2) % areas.length]
  const zipCode = 110000 + (hash % 90000)

  const amount = 2000 + (hash % 3000)
  const units = 300 + (hash % 400)

  const dueDate = new Date()
  dueDate.setDate(dueDate.getDate() + (10 + (hash % 15)))

  return {
    id: `others-${serviceNumber}`,
    serviceNumber,
    consumerName,
    address: `${(hash % 999) + 1} ${area}, ${city} - ${zipCode}`,
    amount,
    units,
    dueDate: dueDate.toISOString().split("T")[0],
    month: "October 2024",
  }
}

export default function PayOthersBillPage() {
  const [serviceNumber, setServiceNumber] = useState("")
  const [billFound, setBillFound] = useState<OthersBill | null>(null)
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setBillFound(null)

    if (!serviceNumber.trim()) {
      setError("Please enter a service number")
      return
    }

    setSearching(true)

    setTimeout(() => {
      try {
        const bill = generateBillData(serviceNumber)
        setBillFound(bill)
      } catch {
        setError("Failed to retrieve bill. Please try again.")
      }
      setSearching(false)
    }, 1500)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Pay Someone Else's Bill</h1>
        <p className="text-gray-600">Help family or friends pay their electricity bill using their service number</p>
      </div>

      {/* Search Section */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Search Bill</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Service Number</label>
              <div className="flex gap-2">
                <Input
                  placeholder="Enter any service number (e.g., PWR-0001)"
                  value={serviceNumber}
                  onChange={(e) => setServiceNumber(e.target.value)}
                  disabled={searching}
                />
                <Button type="submit" disabled={searching} className="bg-blue-600 hover:bg-blue-700">
                  <Search className="w-4 h-4 mr-2" />
                  {searching ? "Searching..." : "Search"}
                </Button>
              </div>
              <p className="text-xs text-gray-500">Enter any service number format</p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-red-900">Error</p>
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              </div>
            )}
          </form>
        </CardContent>
      </Card>

      {/* Bill Details */}
      {billFound && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Bill Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Consumer Info */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">Consumer Name</h3>
                <p className="text-lg font-semibold">{billFound.consumerName}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">Service Number</h3>
                <p className="text-lg font-semibold">{billFound.serviceNumber}</p>
              </div>
            </div>

            {/* Address */}
            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-2">Address</h3>
              <p className="text-gray-700">{billFound.address}</p>
            </div>

            {/* Bill Info */}
            <div className="grid md:grid-cols-3 gap-4 p-4 bg-blue-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Bill Month</p>
                <p className="font-semibold">{billFound.month}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Units Consumed</p>
                <p className="font-semibold">{billFound.units} kWh</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Due Date</p>
                <p className="font-semibold">{new Date(billFound.dueDate).toLocaleDateString()}</p>
              </div>
            </div>

            {/* Amount */}
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-lg">
              <p className="text-gray-600 mb-2">Amount Due</p>
              <p className="text-4xl font-bold text-blue-600 mb-4">₹{billFound.amount}</p>
              <Link href={`/dashboard/pay-others-bill/${billFound.id}`}>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6">Proceed to Payment</Button>
              </Link>
            </div>

            {/* Security Notice */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-yellow-800">
                Make sure you have the correct service number before proceeding with payment.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Info Section */}
      {!billFound && !error && (
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">How it works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-gray-600">
              <div className="flex gap-3">
                <div className="text-blue-600 font-bold min-w-fit">1.</div>
                <p>Enter any service number to search for a bill</p>
              </div>
              <div className="flex gap-3">
                <div className="text-blue-600 font-bold min-w-fit">2.</div>
                <p>Verify the consumer details and bill amount</p>
              </div>
              <div className="flex gap-3">
                <div className="text-blue-600 font-bold min-w-fit">3.</div>
                <p>Choose your payment method</p>
              </div>
              <div className="flex gap-3">
                <div className="text-blue-600 font-bold min-w-fit">4.</div>
                <p>Complete the payment securely</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Examples</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p className="text-gray-600">Try any service number format:</p>
              <div className="space-y-2 font-mono text-sm bg-gray-50 p-3 rounded">
                <p>• PWR-0001</p>
                <p>• PWR-5678</p>
                <p>• ELEC-9999</p>
                <p>• or any custom number</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
