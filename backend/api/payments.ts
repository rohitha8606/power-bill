"use server"

export async function processPayment(
  serviceNumber: string,
  amount: number,
  paymentMethod: string,
  paymentDetails: any,
) {
  try {
    const payment = {
      id: `TXN-${Date.now()}`,
      serviceNumber,
      amount,
      paymentMethod,
      status: "completed",
      transactionDate: new Date().toISOString(),
      details: paymentDetails,
    }

    if (typeof window !== "undefined") {
      const payments = JSON.parse(localStorage.getItem("payments") || "[]")
      payments.push(payment)
      localStorage.setItem("payments", JSON.stringify(payments))
    }

    return {
      success: true,
      transactionId: payment.id,
      message: "Payment processed successfully",
    }
  } catch (error) {
    return {
      success: false,
      error: "Payment processing failed",
    }
  }
}

export async function getPaymentHistory(serviceNumber: string) {
  try {
    if (typeof window !== "undefined") {
      const payments = JSON.parse(localStorage.getItem("payments") || "[]")
      return payments.filter((p: any) => p.serviceNumber === serviceNumber)
    }
    return []
  } catch (error) {
    return []
  }
}
