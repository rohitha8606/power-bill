"use client"

import type React from "react"

import { useParams, useRouter } from "next/navigation"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { AlertCircle, CheckCircle2 } from "lucide-react"

type PaymentMethod = "upi" | "creditCard" | "debitCard" | "netBanking"

export default function PaymentPage() {
  const params = useParams()
  const router = useRouter()
  const billId = params.id as string
  const billAmount = 2500

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi")
  const [loading, setLoading] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const [formData, setFormData] = useState({
    upiId: "",
    cardNumber: "",
    cardHolder: "",
    expiryDate: "",
    cvv: "",
    bankName: "",
  })

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate payment processing
    setTimeout(() => {
      setPaymentSuccess(true)
      setLoading(false)
    }, 2000)
  }

  if (paymentSuccess) {
    return (
      <div className="max-w-md mx-auto px-4 py-12">
        <Card>
          <CardContent className="p-12 text-center">
            <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Payment Successful!</h2>
            <p className="text-gray-600 mb-6">Your electricity bill of ₹{billAmount} has been paid successfully.</p>
            <p className="text-sm text-gray-500 mb-6">
              Transaction ID: TXN{Math.random().toString(36).substr(2, 9).toUpperCase()}
            </p>
            <Button onClick={() => router.push("/dashboard/bills")} className="w-full bg-blue-600 hover:bg-blue-700">
              Back to Bills
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="grid md:grid-cols-3 gap-6">
        {/* Bill Summary */}
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Bill Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">Amount Due</p>
              <p className="text-3xl font-bold text-blue-600">₹{billAmount}</p>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Bill ID:</span>
                <span className="font-semibold">PWR-{billId}</span>
              </div>
              <div className="flex justify-between">
                <span>Due Date:</span>
                <span className="font-semibold">Nov 15, 2024</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Select Payment Method</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePayment} className="space-y-6">
              <RadioGroup value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as PaymentMethod)}>
                <div className="space-y-4">
                  {/* UPI */}
                  <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-blue-50">
                    <RadioGroupItem value="upi" id="upi" />
                    <Label htmlFor="upi" className="flex-1 cursor-pointer">
                      <span className="font-semibold">UPI Payment</span>
                      <p className="text-sm text-gray-600">Pay using UPI ID</p>
                    </Label>
                  </div>
                  {paymentMethod === "upi" && (
                    <div className="ml-8 space-y-3 p-4 bg-blue-50 rounded-lg">
                      <Input
                        placeholder="Enter UPI ID (e.g., yourname@upi)"
                        value={formData.upiId}
                        onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                      />
                    </div>
                  )}

                  {/* Credit Card */}
                  <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-blue-50">
                    <RadioGroupItem value="creditCard" id="creditCard" />
                    <Label htmlFor="creditCard" className="flex-1 cursor-pointer">
                      <span className="font-semibold">Credit Card</span>
                      <p className="text-sm text-gray-600">Visa, Mastercard, Amex</p>
                    </Label>
                  </div>
                  {paymentMethod === "creditCard" && (
                    <div className="ml-8 space-y-3 p-4 bg-blue-50 rounded-lg">
                      <Input
                        placeholder="Card Number"
                        maxLength={19}
                        value={formData.cardNumber}
                        onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                      />
                      <Input
                        placeholder="Cardholder Name"
                        value={formData.cardHolder}
                        onChange={(e) => setFormData({ ...formData, cardHolder: e.target.value })}
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <Input
                          placeholder="MM/YY"
                          value={formData.expiryDate}
                          onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                        />
                        <Input
                          placeholder="CVV"
                          type="password"
                          maxLength={3}
                          value={formData.cvv}
                          onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                        />
                      </div>
                    </div>
                  )}

                  {/* Debit Card */}
                  <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-blue-50">
                    <RadioGroupItem value="debitCard" id="debitCard" />
                    <Label htmlFor="debitCard" className="flex-1 cursor-pointer">
                      <span className="font-semibold">Debit Card</span>
                      <p className="text-sm text-gray-600">Pay with your debit card</p>
                    </Label>
                  </div>
                  {paymentMethod === "debitCard" && (
                    <div className="ml-8 space-y-3 p-4 bg-blue-50 rounded-lg">
                      <Input
                        placeholder="Card Number"
                        maxLength={19}
                        value={formData.cardNumber}
                        onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                      />
                      <Input
                        placeholder="Cardholder Name"
                        value={formData.cardHolder}
                        onChange={(e) => setFormData({ ...formData, cardHolder: e.target.value })}
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <Input
                          placeholder="MM/YY"
                          value={formData.expiryDate}
                          onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                        />
                        <Input
                          placeholder="CVV"
                          type="password"
                          maxLength={3}
                          value={formData.cvv}
                          onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                        />
                      </div>
                    </div>
                  )}

                  {/* Net Banking */}
                  <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-blue-50">
                    <RadioGroupItem value="netBanking" id="netBanking" />
                    <Label htmlFor="netBanking" className="flex-1 cursor-pointer">
                      <span className="font-semibold">Net Banking</span>
                      <p className="text-sm text-gray-600">Pay through your bank account</p>
                    </Label>
                  </div>
                  {paymentMethod === "netBanking" && (
                    <div className="ml-8 space-y-3 p-4 bg-blue-50 rounded-lg">
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                        <option>Select Your Bank</option>
                        <option>State Bank of India (SBI)</option>
                        <option>HDFC Bank</option>
                        <option>ICICI Bank</option>
                        <option>Axis Bank</option>
                        <option>Yes Bank</option>
                        <option>Kotak Bank</option>
                      </select>
                    </div>
                  )}
                </div>
              </RadioGroup>

              {/* Security Notice */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-yellow-800">
                  This is a secure payment gateway. Your payment information is encrypted and safe.
                </p>
              </div>

              <Button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6">
                {loading ? "Processing..." : `Pay ₹${billAmount}`}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
