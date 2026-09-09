import { useEffect, useState } from "react"
import Card from "../../Components/Card"
import styles from './Projetos.module.css'
function Projetos(){
   
   const [repositorios, setRepositorios] = useState([])

   useEffect(() => {
    const buscarRepositorios = async () => {
        const response = await fetch('https://api.github.com/users/DiegoCosta670/repos')
            const data = await response.json()
        setRepositorios(data)

    }
    buscarRepositorios()
   }, [])

    return(
        <section className={styles.projetos}>

            <h2>Projetos</h2>
            {
                repositorios.length > 0 ? (
                    <section className={styles.lista}>
                       {
                        repositorios.map((repo) => (
                            <Card 
                            key={repo.id} 
                            name={repo.name} 
                            description={repo.description}
                            html_url={repo.html_url} />
                        ))
                       }
                    </section>
                ): (
                    <p>Carregando repositórios...</p>
                )
            }

        </section>    
    )
}

export default Projetos