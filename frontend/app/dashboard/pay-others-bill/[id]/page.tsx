"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { AlertCircle, CheckCircle } from "lucide-react"

export default function PayOthersBillPaymentPage({
  params,
}: {
  params: { id: string }
}) {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [paymentMethod, setPaymentMethod] = useState("upi")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [transactionId, setTransactionId] = useState("")
  const [billAmount] = useState(2500)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
    } else {
      setUser(JSON.parse(userData))
    }
  }, [router])

  const handlePayment = async () => {
    setLoading(true)
    setTimeout(() => {
      const txnId = `TXN-${Date.now()}`
      setTransactionId(txnId)
      setSuccess(true)
      setLoading(false)
    }, 2000)
  }

  if (!user) return null

  if (success) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-12 text-center">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-800 mb-2">Payment Successful!</h2>
            <p className="text-green-700 mb-6">Payment has been processed for service {params.id}</p>
            <div className="bg-white p-6 rounded-lg mb-6 text-left">
              <div className="flex justify-between mb-4">
                <span className="text-gray-600">Amount Paid:</span>
                <span className="font-bold">₹{billAmount}</span>
              </div>
              <div className="flex justify-between mb-4">
                <span className="text-gray-600">Transaction ID:</span>
                <span className="font-bold">{transactionId}</span>
              </div>
              <div className="flex justify-between mb-4">
                <span className="text-gray-600">Service Number:</span>
                <span className="font-bold">{params.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Method:</span>
                <span className="font-bold capitalize">{paymentMethod}</span>
              </div>
            </div>
            <div className="space-y-3">
              <Button className="w-full bg-green-600 hover:bg-green-700" onClick={() => router.push("/dashboard")}>
                Back to Dashboard
              </Button>
              <Button variant="outline" className="w-full bg-transparent" onClick={() => window.print()}>
                Download Receipt
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Button variant="ghost" onClick={() => router.back()} className="mb-4">
        ← Back
      </Button>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Bill Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-gray-600">Amount Due</p>
              <p className="text-3xl font-bold text-blue-600">₹{billAmount}</p>
            </div>
            <div>
              <p className="text-gray-600">Service</p>
              <p className="font-semibold">{params.id}</p>
            </div>
            <div>
              <p className="text-gray-600">Billing Period</p>
              <p className="font-semibold">Current Month</p>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Payment Method</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="space-y-3">
                <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <RadioGroupItem value="upi" id="upi" />
                  <Label htmlFor="upi" className="flex-1 cursor-pointer">
                    <span className="font-semibold">UPI</span>
                    <p className="text-sm text-gray-600">Google Pay, PhonePe, Paytm</p>
                  </Label>
                </div>

                <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <RadioGroupItem value="credit_card" id="credit_card" />
                  <Label htmlFor="credit_card" className="flex-1 cursor-pointer">
                    <span className="font-semibold">Credit Card</span>
                    <p className="text-sm text-gray-600">Visa, Mastercard, Amex</p>
                  </Label>
                </div>

                <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <RadioGroupItem value="debit_card" id="debit_card" />
                  <Label htmlFor="debit_card" className="flex-1 cursor-pointer">
                    <span className="font-semibold">Debit Card</span>
                    <p className="text-sm text-gray-600">All major debit cards</p>
                  </Label>
                </div>

                <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <RadioGroupItem value="net_banking" id="net_banking" />
                  <Label htmlFor="net_banking" className="flex-1 cursor-pointer">
                    <span className="font-semibold">Net Banking</span>
                    <p className="text-sm text-gray-600">All major Indian banks</p>
                  </Label>
                </div>
              </div>
            </RadioGroup>

            {paymentMethod === "credit_card" || paymentMethod === "debit_card" ? (
              <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <Label>Card Number</Label>
                  <Input placeholder="1234 5678 9012 3456" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Expiry Date</Label>
                    <Input placeholder="MM/YY" />
                  </div>
                  <div>
                    <Label>CVV</Label>
                    <Input placeholder="123" type="password" />
                  </div>
                </div>
              </div>
            ) : null}

            {paymentMethod === "upi" ? (
              <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <Label>UPI ID</Label>
                  <Input placeholder="yourname@upi" />
                </div>
              </div>
            ) : null}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-blue-800">Your transaction is 100% secure and encrypted</p>
            </div>

            <Button
              onClick={handlePayment}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 py-6 text-lg"
            >
              {loading ? "Processing..." : `Pay ₹${billAmount}`}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
