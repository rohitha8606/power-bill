import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, DollarSign, BarChart3, Shield } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold">PowerBill</h1>
          </div>
          <nav className="flex gap-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700" asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">Manage Your Electricity Bills Easily</h2>
          <p className="text-xl text-gray-600 mb-8">
            Pay your electricity bills online with multiple payment methods and pay others' bills with ease
          </p>
          <div className="flex gap-4 justify-center">
            <Button className="bg-blue-600 hover:bg-blue-700 px-8 py-6 text-lg" asChild>
              <Link href="/signup">Get Started</Link>
            </Button>
            <Button variant="outline" className="px-8 py-6 text-lg bg-transparent" asChild>
              <Link href="/login">Login</Link>
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader>
              <div className="mb-4">
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle>Check Bills</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">View your electricity bills instantly by entering your service number</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-4">
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle>Multiple Payments</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Pay using UPI, Credit Card, Debit Card, or Net Banking</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-4">
                <BarChart3 className="w-8 h-8 text-purple-600" />
              </div>
              <CardTitle>Pay Others</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Pay electricity bills for any customer using their service number</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-4">
                <Shield className="w-8 h-8 text-orange-600" />
              </div>
              <CardTitle>Secure & Safe</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Your data and transactions are fully encrypted and secure</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
