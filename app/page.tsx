import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, Lock, CreditCard, BarChart3 } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="border-b border-blue-200 bg-white/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-yellow-500" />
            <h1 className="text-2xl font-bold text-blue-600">PowerBill</h1>
          </div>
          <div className="flex gap-3">
            <Link href="/login">
              <Button variant="outline">Login</Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-blue-600 hover:bg-blue-700">Sign Up</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">Manage Your Electricity Bills Easily</h2>
          <p className="text-xl text-gray-600 mb-8">
            View your bills, track consumption, and pay securely with multiple payment methods
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Get Started
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader>
              <BarChart3 className="w-8 h-8 text-blue-600 mb-2" />
              <CardTitle>View Bills</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Check your electricity bills and consumption patterns anytime</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Lock className="w-8 h-8 text-blue-600 mb-2" />
              <CardTitle>Secure Login</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Your account is protected with secure authentication</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CreditCard className="w-8 h-8 text-blue-600 mb-2" />
              <CardTitle>Multiple Payments</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Pay via Credit Card, Debit Card, UPI, or Net Banking</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Zap className="w-8 h-8 text-blue-600 mb-2" />
              <CardTitle>Easy Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Manage multiple service connections in one place</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
