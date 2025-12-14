

const API_BASE_URL = "http://localhost:8080";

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
 * Logs out the current user
 * TODO: Implement logout endpoint on Spring Boot backend
 * This should clear the session/cookies
 */
export async function logout() {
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
