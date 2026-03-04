import React, { createContext, useState, useContext, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { User, AuthContextType } from "../types";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);

  const signup = async (
    name: string,
    email: string,
    password: string,
  ): Promise<boolean> => {
    const existingUser = users.find((u) => u.email === email);
    if (existingUser) return false;

    const newUser: User = { name, email, password };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    setUser(newUser);
    await AsyncStorage.setItem("user", JSON.stringify(newUser));
    return true;
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    const found = users.find(
      (u) => u.email === email && u.password === password,
    );
    if (!found) return false;
    setUser(found);
    await AsyncStorage.setItem("user", JSON.stringify(found));
    return true;
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
