import Sidebar from "./Sidebar.jsx";
import { useState, useEffect } from "react";
import TasksSearch from "./TasksSearch.jsx";

export default function Layout({ children }) {
    const [theme, setTheme] = useState("light");

    useEffect(() => {
        const storage = localStorage.getItem("theme");
        if (storage==="light" || storage==="dark") setTheme(storage);
    }, []);

    useEffect(() => {
        document.body.classList.remove("light", "dark");
        document.body.classList.add(
            theme==="light" ? "light-theme" : "dark-theme" );
        localStorage.setItem("theme", theme);

    }, [theme]);


    function toggleTheme() {
        setTheme(prevTheme => prevTheme === "light" ? "dark" : "light");
    }
  return (
    <div
      className="d-flex flex-column flex-md-row"
      style={{ minHeight: "100vh" }}
    >
      <Sidebar />
      <main className={`flex-grow-1 p-3 p-md-5 ` + (theme === "light" ? "light-theme" : "dark-theme")}
      >
          <TasksSearch theme={theme} onToggleTheme={toggleTheme}/>
          {children}
      </main>
    </div>
  );
}
