import { Nav as BootstrapNav, Navbar, Container } from "react-bootstrap";

import React from "react";

export const Nav = ({items,onSeleccion}) => {
  
  return (
    <Navbar bg="light" expand="md">
      <Container>
        <BootstrapNav className="ms-auto">
          {items.map((item)=>{
            <BootstrapNav.Link key={item} onClick={()=> onSeleccion(item)}>
              {item}
            </BootstrapNav.Link> 
          })}
        </BootstrapNav>
      </Container>
    </Navbar>  
  );
};
