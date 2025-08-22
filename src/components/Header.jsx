import { Navbar, Container } from "react-bootstrap";


export const Header = ({usuario,tipo}) => {
  return (
    <Navbar bg="dark" className="px-3">
      <Container className="d-flex justify-content-between">
        <Navbar.Brand className="text-white">
          Proyecto Pagina Web
        </Navbar.Brand>
        <Navbar.Text className="text-white">
          {tipo}-{usuario}
        </Navbar.Text>   
      </Container>
    </Navbar>  
  )
}
