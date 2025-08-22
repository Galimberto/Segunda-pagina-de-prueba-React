import { Container } from "react-bootstrap";

import React from 'react'

export const Home = () => {
  return (
    <Container className="d-flex justify-content-center align-items-center mt-5 h-75 flex-column">
      <h1>Bienvenido a la Aplicacion de Prueba Talento Tech</h1>
      <p className="fs-5 mt-4">Esta es la sección de inicio.</p>
    </Container>
  )
}
