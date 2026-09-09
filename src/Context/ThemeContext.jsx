import { createContext, useState, useEffect } from 'react'

export const ThemeContext = createContext()

export function ThemeProvider({ children }) {
    const [tema, setTema] = useState(() => {
        return localStorage.getItem('tema') || 'light'
    })

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', tema)
        localStorage.setItem('tema', tema)
    }, [tema])

    function alternarTema() {
        setTema(temaAtual => temaAtual === 'light' ? 'dark' : 'light')
    }

    return (
        <ThemeContext.Provider value={{ tema, alternarTema }}>
            {children}
        </ThemeContext.Provider>
    )
}