"use client";

import { createContext, useContext, useState, ReactNode } from "react";

// Define User type (customize based on your DB schema)
interface User {
  id: string;
  email: string;
}

// Define the context shape
interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  isAuth: boolean;
  setIsAuth: (val: boolean) => void;
  logout: () => Promise<any>;
}

// Create context with undefined initially
export const UserContext = createContext<UserContextType | undefined>(
  undefined
);

// Provider Component
export default function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuth, setIsAuth] = useState<boolean>(false);

  const logout = async () => {
    try {
      const res = await fetch(`http://localhost:3001/admin/logout`, {
        method: "POST",
        credentials: "include",
      });
      return await res.json();
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <UserContext.Provider value={{ user, setUser, isAuth, setIsAuth, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
