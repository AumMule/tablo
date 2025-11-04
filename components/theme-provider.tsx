"use client"

import { createContext, type ReactNode } from "react"

export const ThemeContext = createContext<any>(null)

export default function ThemeProvider({ children }: { children: ReactNode }) {
  return <ThemeContext.Provider value={{}}>{children}</ThemeContext.Provider>
}
