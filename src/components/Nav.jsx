import { Nav as BootstrapNav, Navbar, Container } from "react-bootstrap";


export const Nav = ({items,onSeleccion}) => {
  
  return (
    <Navbar bg="light" expand="md">
      <Container>
        <Navbar.Toggle aria-controls="menu-responsive" />
        <Navbar.Collapse id="menu-responsive">
          <BootstrapNav className="ms-auto">
            {items.map((item)=>(
              <BootstrapNav.Link key={item} onClick={()=> onSeleccion(item)}>
                {item}
              </BootstrapNav.Link> 
            ))}
          </BootstrapNav>
        </Navbar.Collapse>
      </Container>
    </Navbar>  
  );
};
