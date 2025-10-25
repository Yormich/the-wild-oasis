import { createContext, useContext, useEffect } from "react";

import useLocalStorageState from "../hooks/useLocalStorageState";

const DarkModeContext = createContext();

export function DarkModeProvider({ children }) {
  const [isDarkMode, setIsDarkMode] = useLocalStorageState(false, "isDarkMode");

  useEffect(
    function () {
      document.documentElement.classList.toggle("dark-mode");
    },
    [isDarkMode]
  );

  function toggleDarkMode() {
    setIsDarkMode((darkMode) => !darkMode);
  }

  return (
    <DarkModeContext.Provider value={{ isDarkMode, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
}

export function useDarkMode() {
  const context = useContext(DarkModeContext);
  if (context === undefined) {
    throw new Error("Context was accessed outside of provider scope");
  }

  return context;
}
