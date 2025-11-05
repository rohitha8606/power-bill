"use server"

export async function loginUser(email: string, password: string) {
  try {
    if (typeof window !== "undefined") {
      const users = JSON.parse(localStorage.getItem("users") || "[]")
      const user = users.find((u: any) => u.email === email && u.password === password)

      if (!user) {
        throw new Error("Invalid credentials")
      }

      return { success: true, user: { id: user.id, email: user.email, name: user.name } }
    }
    return { success: false, error: "Server-side authentication not configured" }
  } catch (error) {
    return { success: false, error: "Authentication failed" }
  }
}

export async function signupUser(email: string, password: string, name: string) {
  try {
    if (typeof window !== "undefined") {
      const users = JSON.parse(localStorage.getItem("users") || "[]")

      if (users.find((u: any) => u.email === email)) {
        throw new Error("User already exists")
      }

      const newUser = {
        id: Date.now().toString(),
        email,
        password,
        name,
        serviceNumber: `PWR-${String(users.length + 1).padStart(4, "0")}`,
        createdAt: new Date().toISOString(),
      }

      users.push(newUser)
      localStorage.setItem("users", JSON.stringify(users))

      return { success: true, user: { id: newUser.id, email: newUser.email, name: newUser.name } }
    }
    return { success: false, error: "Server-side signup not configured" }
  } catch (error) {
    return { success: false, error: "Signup failed" }
  }
}

export async function logoutUser() {
  return { success: true }
}
