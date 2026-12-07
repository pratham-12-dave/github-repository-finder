
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AppProvider } from "./context/AppContext";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import RepositoryDetails from "./pages/RepositoryDetails";
import Users from "./pages/Users";
import Favorites from "./pages/Favorites";
import HistoryPage from "./pages/History";

import "./App.css";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="app-layout">
          <Header />

          <div className="main-layout">
            <Sidebar />

            <main className="content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route
                  path="/repository/:owner/:repo"
                  element={<RepositoryDetails />}
                />
                <Route path="/users" element={<Users />} />
                <Route path="/favorites" element={<Favorites />} />
                <Route path="/history" element={<HistoryPage />} />
              </Routes>
            </main>
          </div>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
