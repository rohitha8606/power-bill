"use server"

export async function getBills(userId: string) {
  try {
    if (typeof window !== "undefined") {
      const bills = JSON.parse(localStorage.getItem("bills") || "[]")
      return bills.filter((bill: any) => bill.userId === userId)
    }
    return []
  } catch (error) {
    return []
  }
}

export async function getBillById(serviceNumber: string) {
  try {
    const lastFour = serviceNumber.slice(-4)
    const billData = {
      serviceNumber,
      consumerName: `Consumer ${lastFour}`,
      address: `${Math.floor(Math.random() * 999)} Main Street, City - 560001`,
      currentMonth: new Date().toLocaleString("en-US", { month: "long", year: "numeric" }),
      units: Math.floor(Math.random() * 200) + 100,
      ratePerUnit: 8.5,
      totalAmount: 0,
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      status: Math.random() > 0.3 ? "unpaid" : "paid",
      paymentHistory: [],
    }

    billData.totalAmount = billData.units * billData.ratePerUnit

    return billData
  } catch (error) {
    return null
  }
}

export async function getOthersBill(serviceNumber: string) {
  return await getBillById(serviceNumber)
}
