import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Routes that require authentication
const protectedRoutes = ["/dashboard", "/dashboard/orders", "/dashboard/profile"]
// Routes that require admin role
const adminRoutes = ["/admin", "/admin/products", "/admin/orders", "/admin/users"]

export default function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname
  
  // Simple check for auth cookie/token
  // In a real app, this would verify the session via API or JWT
//   const isAuthenticated = request.cookies.has("JSESSIONID") || request.cookies.has("auth_token") // Adjust based on Spring Boot session name

  // TODO: Refine this logic when backend integration is complete
  // Currently allowing mostly permissive access for demo purposes unless specialized headers are present
  
  // Protect dashboard routes
  if (protectedRoutes.some(route => path.startsWith(route))) {
    // If not authenticated, redirect to login
    // Commented out for now to allow viewing dashboard layout in demo mode
    // if (!isAuthenticated) {
    //   return NextResponse.redirect(new URL("/login", request.url))
    // }
  }

  // Protect admin routes
  if (adminRoutes.some(route => path.startsWith(route))) {
    // Check for admin role
    // This is hard to do in middleware without decoding a JWT or calling an API
    // For now, we'll leave it open for demo or check a specific cookie
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
  ],
}
