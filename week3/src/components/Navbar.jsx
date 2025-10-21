import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="bg-gray-900 text-white flex justify-between items-center px-6 py-4">
      <h1 className="text-2xl font-bold">Week 3 Project</h1>
      <div className="flex items-center gap-6">
        <Link to="/" className="hover:text-blue-400">Home</Link>
        <Link to="/tasks" className="hover:text-blue-400">Tasks</Link>
        <Link to="/api" className="hover:text-blue-400">API</Link>
        <button
          onClick={toggleTheme}
          className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
        >
          {theme === "light" ? "Dark" : "Light"} Mode
        </button>
      </div>
    </nav>
  );
}
