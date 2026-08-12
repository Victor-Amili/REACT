import {React, useContext } from 'react'
import { ThemeContext } from './ThemeContext';


function Page() {

    const {theme, toggleTheme } = useContext(ThemeContext);

    const styles = {
        backgroundColor: theme === "light" ? "#fff" : "#333",
        color: theme === "light" ? "#333" : "#fff",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        JustifyContent: "center",
        alignItems: "center",
        transition: "all 0.3s ease"
    }

  return (
    <div style={styles}>
        <h1>{theme.toUpperCase()} MODE</h1>
        <button onClick={toggleTheme}>
            Toggle Theme
        </button>
    </div>
  )
}

export default Page