import { Link } from 'react-router-dom'
import styles from './Home.module.css'

function Home() {
    return (
        <>
            
            <section className={styles.home}> 
            <div className={styles.apresentação}>
                <p>
                    Olá, sou<br/>
                    <span>Diego da Silva</span><br/>
                        Desenvolvedor Front End<br/>
                </p>
            <Link to='/sobre' className={`${styles.btn} ${styles.btn_secondary}`}>Saiba mais sobre mim</Link>
            </div>
    <figure>
        <img className= {styles.img_home} src="undraw_developer-activity_4zqd.svg" alt="Imagem do home" />
    </figure>
            </section>
            
        </>
    )
}

export default Home