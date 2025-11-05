"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { Loader2 } from "lucide-react"

interface BillInfo {
  serviceNumber: string
  consumerName: string
  address: string
}

export default function PayOthersBillPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [serviceNumber, setServiceNumber] = useState("")
  const [billInfo, setBillInfo] = useState<BillInfo | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
    } else {
      setUser(JSON.parse(userData))
    }
  }, [router])

  const searchBill = async () => {
    if (!serviceNumber.trim()) {
      setError("Please enter a service number")
      return
    }

    setLoading(true)
    setError("")
    setBillInfo(null)

    // Simulate API call
    setTimeout(() => {
      const lastFour = serviceNumber.slice(-4)
      setBillInfo({
        serviceNumber: serviceNumber,
        consumerName: `Consumer ${lastFour}`,
        address: `${Math.floor(Math.random() * 999)} Main Street, City - 560001`,
      })
      setLoading(false)
    }, 500)
  }

  if (!user) return null

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Pay Others' Bills</h1>
      <p className="text-gray-600 mb-8">Pay electricity bills for any customer using their service number</p>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Search Bill</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label htmlFor="service">Service Number</Label>
              <div className="flex gap-2 mt-2">
                <Input
                  id="service"
                  placeholder="e.g., PWR-0001 or any service number"
                  value={serviceNumber}
                  onChange={(e) => setServiceNumber(e.target.value)}
                  disabled={loading}
                />
                <Button onClick={searchBill} disabled={loading} className="bg-blue-600 hover:bg-blue-700 px-8">
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Searching
                    </>
                  ) : (
                    "Search"
                  )}
                </Button>
              </div>
            </div>

            {error && <p className="text-red-600 text-sm">{error}</p>}
          </div>
        </CardContent>
      </Card>

      {billInfo && (
        <Card>
          <CardHeader>
            <CardTitle>Bill Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <p className="text-gray-600">Service Number</p>
                <p className="font-bold text-lg">{billInfo.serviceNumber}</p>
              </div>
              <div>
                <p className="text-gray-600">Consumer Name</p>
                <p className="font-bold text-lg">{billInfo.consumerName}</p>
              </div>
              <div>
                <p className="text-gray-600">Address</p>
                <p className="font-bold text-lg text-sm">{billInfo.address}</p>
              </div>
            </div>

            <div className="border-t pt-6">
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <p className="text-sm text-blue-800">
                  Please verify the consumer details above before proceeding to payment. Ensure you have the correct
                  service number.
                </p>
              </div>

              <div className="flex gap-4">
                <Button className="flex-1 bg-blue-600 hover:bg-blue-700" asChild>
                  <Link href={`/dashboard/pay-others-bill/${billInfo.serviceNumber}`}>Proceed to Payment</Link>
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => {
                    setServiceNumber("")
                    setBillInfo(null)
                  }}
                >
                  Search Again
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
