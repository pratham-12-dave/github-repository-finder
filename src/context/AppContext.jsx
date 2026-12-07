
import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [favorites, setFavorites] = useState(() =>
    JSON.parse(localStorage.getItem("favorites") || "[]")
  );

  const [history, setHistory] = useState(() =>
    JSON.parse(localStorage.getItem("searchHistory") || "[]")
  );

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  useEffect(() => {
    document.documentElement.dataset.theme =
      darkMode ? "dark" : "light";

    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("searchHistory", JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  function toggleFavorite(repo) {
    setFavorites((previous) =>
      previous.some((item) => item.id === repo.id)
        ? previous.filter((item) => item.id !== repo.id)
        : [...previous, repo]
    );
  }

  function addHistory(keyword) {
    const value = keyword.trim();
    if (!value) return;

    setHistory((previous) => [
      value,
      ...previous.filter(
        (item) => item.toLowerCase() !== value.toLowerCase()
      ),
    ].slice(0, 20));
  }

  function clearHistory() {
    setHistory([]);
  }

  return (
    <AppContext.Provider
      value={{
        favorites,
        toggleFavorite,
        history,
        addHistory,
        clearHistory,
        darkMode,
        setDarkMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
