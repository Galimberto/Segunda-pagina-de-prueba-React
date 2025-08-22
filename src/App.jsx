import { useState } from 'react'
//import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { Nav } from './components/Nav'
import { Header } from './components/Header'
import { Home } from './components/Home'
import { Footer } from './components/Footer'
import {Contact} from './components/Contact'
import {Gallery} from './components/Gallery'

function App() {
  const usuario="Angel Carregal"
  const tipo="Administrador"
  const navItems=["Inicio","Galeria","Contacto"]
  /*const imagenes=[
    "https://picsum.photos/200/300?random=1",
    "https://picsum.photos/200/300?random=2",
    "https://picsum.photos/200/300?random=3"
  ]
  */
  const imagenes = [
    "/acce1.webp",
    "/acce2.webp",
    "/acce3.webp",
    "/acce4.webp",
    "/camara.webp",
    "/cubierta1.webp",
    "/cubierta2.webp"
  ]

  const [seccion, setSeccion] = useState("Galeria")
  const renderContenido=() =>{
    switch(seccion){
      case "Inicio":
        return <Home />
      case "Galeria":
        return <Gallery imagenes={imagenes} />
      case "Contacto":
        return <Contact />
      default:
        return <Home />     
    }
  }

  return (
    <div className='d-flex flex-column min-vh-100'>
      <Header tipo={tipo} usuario={usuario}/>
      <Nav items={navItems} onSeleccion={setSeccion}/>
      <main className='flex-grow-1 p-3'>
        {renderContenido()}
      </main>
      <Footer />
    </div>
  )
}

export default App
