import React, { createContext, useContext, useState, useEffect } from "react";
import { UserProfile, UserRole, FactoryProfile } from "../types";
import { DEMO_USERS, DEMO_FACTORY } from "../data/mockData";
import { AuthService, AuthSession } from "../services/authService";

interface AuthContextType {
  isAuthenticated: boolean;
  currentUser: UserProfile;
  session: AuthSession | null;
  login: (email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  loginAsRole: (role: UserRole) => Promise<void>;
  logout: () => void;
  registerUser: (newUser: { name: string; email: string; role: UserRole; department: string }) => void;
  switchRole: (role: UserRole) => void;
  allUsers: UserProfile[];
  factory: FactoryProfile;
  updateFactoryProfile: (updates: Partial<FactoryProfile>) => void;
  hasPermission: (permissionKey: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [allUsers, setAllUsers] = useState<UserProfile[]>(() => {
    const savedUsers = localStorage.getItem("factoryos_users_db_v2");
    if (savedUsers) {
      try {
        return JSON.parse(savedUsers);
      } catch (e) {
        return DEMO_USERS;
      }
    }
    return DEMO_USERS;
  });

  const [currentSession, setCurrentSession] = useState<AuthSession | null>(() => {
    return AuthService.getSession();
  });

  const [factory, setFactory] = useState<FactoryProfile>(DEMO_FACTORY);

  useEffect(() => {
    AuthService.saveUsers(allUsers);
  }, [allUsers]);

  const login = async (email: string, password?: string): Promise<{ success: boolean; error?: string }> => {
    const result = await AuthService.authenticate(email, password);
    if (result.session) {
      setCurrentSession(result.session);
      return { success: true };
    }
    return { success: false, error: result.error || "Authentication failed" };
  };

  const loginAsRole = async (role: UserRole) => {
    const session = await AuthService.authenticateRole(role);
    setCurrentSession(session);
  };

  const logout = () => {
    AuthService.logout();
    setCurrentSession(null);
  };

  const switchRole = async (role: UserRole) => {
    const foundUser = allUsers.find((u) => u.role === role) || DEMO_USERS.find((u) => u.role === role);
    if (foundUser) {
      const newSession: AuthSession = {
        user: foundUser,
        token: currentSession?.token || `f3os_token_${Date.now()}`,
        expiresAt: Date.now() + 24 * 60 * 60 * 1000,
        metadata: {
          lastLoginAt: new Date().toISOString(),
          userAgent: navigator.userAgent,
        },
      };
      localStorage.setItem("factoryos_auth_session_v2", JSON.stringify(newSession));
      setCurrentSession(newSession);
    }
  };

  const registerUser = (newUser: { name: string; email: string; role: UserRole; department: string }) => {
    const createdUser: UserProfile = {
      id: `USR-${Date.now().toString().slice(-4)}`,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80`,
      department: newUser.department || "Operations",
      factoryId: factory.id,
      factoryName: factory.name,
      permissions: ["view_all", "update_workorder"],
    };

    const updatedUsers = [createdUser, ...allUsers];
    setAllUsers(updatedUsers);
    AuthService.saveUsers(updatedUsers);

    const newSession: AuthSession = {
      user: createdUser,
      token: `f3os_token_reg_${Date.now()}`,
      expiresAt: Date.now() + 24 * 60 * 60 * 1000,
      metadata: {
        lastLoginAt: new Date().toISOString(),
        userAgent: navigator.userAgent,
      },
    };
    localStorage.setItem("factoryos_auth_session_v2", JSON.stringify(newSession));
    setCurrentSession(newSession);
  };

  const updateFactoryProfile = (updates: Partial<FactoryProfile>) => {
    setFactory((prev) => ({ ...prev, ...updates }));
  };

  const hasPermission = (permissionKey: string): boolean => {
    if (!currentSession) return false;
    const currentUser = currentSession.user;
    if (currentUser.permissions.includes("all")) return true;
    if (currentUser.role === "Super Admin" || currentUser.role === "Factory Owner") return true;
    return currentUser.permissions.includes(permissionKey);
  };

  const currentUser = currentSession?.user || DEMO_USERS[0];
  const isAuthenticated = !!currentSession;

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        currentUser,
        session: currentSession,
        login,
        loginAsRole,
        logout,
        registerUser,
        switchRole,
        allUsers,
        factory,
        updateFactoryProfile,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};


