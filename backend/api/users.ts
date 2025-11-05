"use server"

export async function getUserProfile(userId: string) {
  try {
    if (typeof window !== "undefined") {
      const users = JSON.parse(localStorage.getItem("users") || "[]")
      const user = users.find((u: any) => u.id === userId)

      if (!user) return null

      return {
        id: user.id,
        email: user.email,
        name: user.name,
        serviceNumber: user.serviceNumber,
        address: user.address || "",
        phone: user.phone || "",
        createdAt: user.createdAt,
      }
    }
    return null
  } catch (error) {
    return null
  }
}

export async function updateUserProfile(userId: string, updates: any) {
  try {
    if (typeof window !== "undefined") {
      const users = JSON.parse(localStorage.getItem("users") || "[]")
      const userIndex = users.findIndex((u: any) => u.id === userId)

      if (userIndex === -1) throw new Error("User not found")

      users[userIndex] = { ...users[userIndex], ...updates }
      localStorage.setItem("users", JSON.stringify(users))

      return { success: true, user: users[userIndex] }
    }
    return { success: false, error: "Profile update failed" }
  } catch (error) {
    return { success: false, error: "Profile update failed" }
  }
}
