import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
function App() {

  return (
    <>
      <Header/> 
        <section className="container"> 
          <div className='apresentação'>
            <p>
              Olá, sou<br/>
              <span>Diego da Silva</span><br/>
              Desenvolvedor Front End<br/>
            </p>
            <button className='btn btn-red'>Saiba mais sobre mim</button>
          </div>

          <figure>
            <img clasName= 'img-home' src="undraw_developer-activity_4zqd.svg" alt="Imagem do home" />
          </figure>
        </section>
      <Footer/>
    </>
  )
}

export default App
