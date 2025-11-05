"use client"

import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Zap } from "lucide-react"

export function DashboardNavbar() {
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/login")
  }

  return (
    <nav className="border-b bg-white sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Zap className="w-6 h-6 text-blue-600" />
          <span className="font-bold text-lg">PowerBill</span>
        </Link>

        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/dashboard/bills">Bills</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/dashboard/pay-others-bill">Pay Others</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/dashboard/profile">Profile</Link>
          </Button>
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>
    </nav>
  )
}
