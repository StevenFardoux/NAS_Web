import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { IUser, IAuthCtx } from "../interfaces";


const AutContext = createContext<IAuthCtx | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<IUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    if (!user) {
      fetchUser();
    }
  }, []);



  const updateUserState = (newUser: IUser | null): void => {
    setUser(newUser);
    setIsAuthenticated(!!newUser);
  }; 
  
  const fetchUser = async (): Promise<void> => {
    try {
      const response = await axios.get<{ user: IUser}>(
        "",
        { withCredentials: true }
      );
  
      updateUserState(response.data.user);
    } catch (error) {
      updateUserState(null);  
    }
  };

  const login = async (username: string, password: string): Promise<IUser> => {
    try {
      const response = await axios.post<{ message: string; user: IUser}>(
        "",
        { username, password },
        { withCredentials: true }
    );
    updateUserState(response.data.user);
    return response.data.user;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Erreur de connexion");
    }
  };

  const logout = async (): Promise<void> => {
    try {
      const response = await axios.post(
        "",
        { withCredentials: true }
      );
      updateUserState(null);
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Erreur lors de la déconnexion");
    }
  };

  const register = async (username: string, password: string): Promise<void> => {
    try {
      const response = await axios.post<{ message: string }>(
        "",
        { username, password },
        { withCredentials: true }
      );
    } catch (error: any) {
      throw new Error(error.response?.data?.error || "Erreur lors de la création du compte");
    }
  };

  return (
    <AutContext.Provider value={{ user, isAuthenticated, login, logout, register }}>
      {children}
    </AutContext.Provider>
  );
};

export const useAuth = (): IAuthCtx => {
  const context = useContext(AutContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};


