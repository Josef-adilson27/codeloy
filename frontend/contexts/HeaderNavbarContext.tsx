// contexts/HeaderNavbarContext.tsx
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

// ============================================
// ТИПЫ
// ============================================
interface HeaderNavbarContextType {
  isNavbarOpen: boolean;
  toggleNavbar: () => void;
  closeNavbar: () => void;
  openNavbar: () => void;
}

// ============================================
// СОЗДАНИЕ КОНТЕКСТА
// ============================================
const HeaderNavbarContext = createContext<HeaderNavbarContextType | undefined>(
  undefined,
);

// ============================================
// ПРОВАЙДЕР
// ============================================
export const HeaderNavbarProvider = ({ children }: { children: ReactNode }) => {
  const [isNavbarOpen, setIsNavbarOpen] = useState(false);

  const toggleNavbar = () => {
    setIsNavbarOpen((prev) => !prev);
  };
  const closeNavbar = () => {
    setIsNavbarOpen(false);
  };

  const openNavbar = () => {
    setIsNavbarOpen(true);
  };

  const value: HeaderNavbarContextType = {
    isNavbarOpen,
    toggleNavbar,
    closeNavbar,
    openNavbar,
  };

  return (
    // ✅ Используем .Provider
    <HeaderNavbarContext.Provider value={value}>
      {children}
    </HeaderNavbarContext.Provider>
  );
};

// ============================================
// ХУК ДЛЯ ИСПОЛЬЗОВАНИЯ
// ============================================
export const useHeaderNavbar = () => {
  const context = useContext(HeaderNavbarContext);
  if (!context) {
    throw new Error("useHeaderNavbar must be used within HeaderNavbarProvider");
  }
  return context;
};
