import { Navigate } from "react-router-dom";
import { useAuthStore } from "./AuthRoute";

// Required login (anyone who is logged in)
export function AuthRoute({ children }: { children: React.ReactNode }) {
  const { isLoggedIn } = useAuthStore();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

// Customer only
export function CustomerRoute({ children }: { children: React.ReactNode }) {
  const { isLoggedIn, user } = useAuthStore();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== "customer") {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

// Guest only (not logged in)
export function GuestRoute({ children }: { children: React.ReactNode }) {
  const { isLoggedIn } = useAuthStore();

  if (isLoggedIn) {
    return <Navigate to="/event" replace />;
  }

  return <>{children}</>;
}
