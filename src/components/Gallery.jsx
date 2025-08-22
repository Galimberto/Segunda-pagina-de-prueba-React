import { Container, Row, Col, Card } from "react-bootstrap";


export const Gallery = ({ imagenes }) => {
  return (
    <Container>
      <h2>Galería</h2>
      <Row>
        {imagenes.map((url, idx) => (
          <Col md={4} key={idx} className="mb-4">
            <Card>
              <Card.Img variant="top" src={url} />
              <Card.Body>
                <Card.Text>Imagenes {idx + 1}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  )
}
