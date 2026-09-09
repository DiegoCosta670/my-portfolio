import styles from './Contatos.module.css'
import {GoMail} from 'react-icons/go'
import {BsInstagram, BsGithub} from 'react-icons/bs'

function Contatos(){
    return(
        <>
          
            <section className={styles.contatos}>
                <h2>Contatos</h2>
                <h3>Entre em contato comigo</h3>
                <p>Para que possamos conversar mais sobre</p>
                
                <div className={styles.icones}>
                    
                    <a href='mailto:diegodasilvacostta32@gmail.com' target='_blank' rel='noopener noreferrer'>
                        <GoMail className={styles.icone} />
                    </a>

                    <a href="http://instagram.com/dg.silvasz" target='_blank'>
                    <BsInstagram className={styles.icone}  />
                    </a>
                    <a href='http://github.com/DiegoCosta670' target='-blank'>
                    <BsGithub className={styles.icone} />
                    </a>
                </div>

            </section>
          

        </>    
    )
}

export default Contatos 