import { useState } from 'react'
//import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { Nav } from 'react-bootstrap'
import { Header } from './components/Header'

function App() {
  const usuario="Angel Carregal"
  const tipo="Administrador"
  const navItems=["Inicio","Galeria","Contacto"]
  const imagenes=[
    "https://picsum.photos/200/300?random=1",
    "https://picsum.photos/200/300?random=2",
    "https://picsum.photos/200/300?random=3"
  ]
  const [seccion, setSeccion] = useState("Inicio")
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
    </div>
  )
}

export default App
