"use client"

import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Zap, LogOut } from "lucide-react"

export function Navbar() {
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/login")
  }

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Zap className="w-8 h-8 text-yellow-500" />
          <h1 className="text-2xl font-bold text-blue-600">PowerBill</h1>
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="text-gray-700 hover:text-blue-600 font-medium">
            Dashboard
          </Link>
          <Link href="/dashboard/bills" className="text-gray-700 hover:text-blue-600 font-medium">
            Bills
          </Link>
          <Link href="/dashboard/pay-others-bill" className="text-gray-700 hover:text-blue-600 font-medium">
            Pay Others Bill
          </Link>
          <Link href="/dashboard/profile" className="text-gray-700 hover:text-blue-600 font-medium">
            Profile
          </Link>
          <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2 bg-transparent">
            <LogOut className="w-4 h-4" /> Logout
          </Button>
        </div>
      </div>
    </nav>
  )
}
