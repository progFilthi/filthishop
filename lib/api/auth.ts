import { User, ProfileResponse } from "@/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

/**
 * Redirects the user to Google OAuth login via Spring Boot
 * The Spring Boot backend handles the OAuth flow
 */
export function loginWithGoogle(): void {
  // This redirects to Spring Boot's OAuth2 authorization endpoint
  // Spring Boot will redirect to Google, then back to the configured redirect URI
  window.location.href = `${API_BASE_URL}/oauth2/authorization/google`;
}
 
/**
 * Fetches the current user's profile from the backend
 * TODO: This endpoint returns ProfileResponseDto from Spring Boot
 * Endpoint: GET /api/v1/users/profile
 */
export async function getCurrentUser(): Promise<User | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/users/profile`, {
      method: "GET",
      credentials: "include", // Important: includes cookies for session auth
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        // User is not authenticated
        return null;
      }
      throw new Error("Failed to fetch user profile");
    }

    const profile: ProfileResponse = await response.json();
    
    // Transform ProfileResponseDto to our User type
    // TODO: Backend should include id, createdAt, updatedAt in the response
    return {
      id: "", // Not provided by current backend
      name: profile.name,
      email: profile.email,
      imageUrl: profile.imageUrl ?? undefined,
      role: profile.role as "CUSTOMER" | "ADMIN",
      createdAt: new Date().toISOString(), // Placeholder
      updatedAt: new Date().toISOString(), // Placeholder
    };
  } catch (error) {
    console.error("Error fetching current user:", error);
    return null;
  }
}

/**
 * Logs out the current user
 * TODO: Implement logout endpoint on Spring Boot backend
 * This should clear the session/cookies
 */
export async function logout(): Promise<void> {
  try {
    // TODO: Call Spring Boot logout endpoint
    // await fetch(`${API_BASE_URL}/api/auth/logout`, {
    //   method: "POST",
    //   credentials: "include",
    // });
    
    // For now, redirect to Spring Boot's logout
    window.location.href = `${API_BASE_URL}/logout`;
  } catch (error) {
    console.error("Error during logout:", error);
    // Redirect to home page even if logout fails
    window.location.href = "/";
  }
}

/**
 * Check if user is authenticated
 */
export async function isAuthenticated(): Promise<boolean> {
  const user = await getCurrentUser();
  return user !== null;
}

/**
 * Check if user has admin role
 */
export async function isAdmin(): Promise<boolean> {
  const user = await getCurrentUser();
  return user?.role === "ADMIN";
}
