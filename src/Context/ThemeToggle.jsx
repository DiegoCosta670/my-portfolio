import { use, useContext } from "react"
import { ThemeContext } from "./ThemeContext"

function ThemeToggle(){
    const {tema, alternarTema} = useContext(ThemeContext)
    
    return (
         <button className="theme-toggle" onClick={alternarTema} aria-label="Alternar tema">
      {tema === 'light' ? '🌙' : '☀️'}
    </button>
    )
}

export default ThemeToggle