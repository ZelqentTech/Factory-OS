import React from "react";
import { useAuth } from "../../context/AuthContext";
import { isModuleAllowedForRole } from "../../config/rbac";
import { AccessDenied } from "./AccessDenied";

interface RBACGuardProps {
  moduleKey: string;
  children: React.ReactNode;
  onNavigateHome: () => void;
}

export const RBACGuard: React.FC<RBACGuardProps> = ({
  moduleKey,
  children,
  onNavigateHome,
}) => {
  const { currentUser } = useAuth();
  const isAllowed = isModuleAllowedForRole(moduleKey, currentUser.role);

  if (!isAllowed) {
    return <AccessDenied moduleKey={moduleKey} onNavigateHome={onNavigateHome} />;
  }

  return <>{children}</>;
};

