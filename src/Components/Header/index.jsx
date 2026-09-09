import {useContext} from 'react'
import {ThemeContext} from '../../Context/ThemeContext'
import {FaSun, FaMoon} from 'react-icons/fa'
import {Link} from 'react-router-dom'
import styles from './Header.module.css'     


export default function Header(){
        const{tema, alternarTema} = useContext(ThemeContext)
    
    return(
        <header className={styles.header}>
            <Link to='/'>
                <span>Diego.dev</span>
            </Link>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/sobre">Sobre</Link>
                <Link to="/projetos">Projetos</Link>
                <Link to="/contatos">Contatos</Link>
                
            </nav>

            <button onClick={alternarTema}>
                {tema === 'light' ? <FaMoon/> : <FaSun/> }
            </button>
        </header>
    )
}


