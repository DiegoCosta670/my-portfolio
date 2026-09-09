import styles from './Sobre.module.css'
import Avatar from './images/Avatar.png'
import html from './images/icon-html.svg'
import css from './images/icon-css.svg'
import js from './images/icon-js.svg'
import react from './images/icon-react.svg'


function Sobre(){
    return(
        <section className={styles.sobre}>
          
            <div className={styles.bio}>
                <img src={Avatar} alt="Minha foto" className={styles.avatar} />
                <div>
                <div className={styles.textos}>
                    <h2></h2>

                    <p>Sou <span>Diego da Silva </span> <br />
                    <strong>Desenvolvedor Front-end </strong> <br />
                    Atualmente cursando Engenharia de Software. </p>

                    <p>Entrei na UFC no semestre 2024.2 e atualmente estou no meu 5° semestre.</p>
                    
                    <p>Meus objetivos nesse curso é conseguir ter conhecimento o suficiente para o <br />
                       mercado de trabalho. Atualmente o meu objetivo é entrar na IncludeJr para conseguir <br />
                       experiência para o mercado e melhorar minhas habilidades.</p>

                    <p>No meu tempo livre eu costumo ir para academia e praticar esporte. Também costumo trabalhar <br />
                       no deposito da minha fámilia para ajudar eles. </p>

                    <p>Não tenho nenhum curso, graduação ou certificações, mas estou trabalhando nisso para conseguir <br />
                       algumas certificções de alguns cursos online. </p>

                    <p>Atuamente eu não faço parte de nenhum projeto, mas ano passado eu fiz parte <br/>
                         do PAE (Projeto de
                        Apoio ao Ensino), <br/>
                        onde eu fiquei cerca de 9 meses lá. <br />
                         Nesse projeto acabamos desenvolvendo uma
                        oficina sobre IA e seu uso nos estudos. 
                    </p>
                </div>


                </div>
            </div>
            
            <div className={styles.techs}>
                <h3>techs</h3>
                <div className={styles.icones}>
                    <img src={html} alt="Ícone do HTML" />
                    <img src={css} alt="Ícone do CSS" />
                    <img src={js} alt="Ícone do JavaScript" />
                    <img src={react} alt="Ícone do React" />

                </div>
            </div>

        </section>
    )
}

export default Sobre