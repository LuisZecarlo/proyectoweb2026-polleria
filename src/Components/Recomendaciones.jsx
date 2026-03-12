import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useGlobal } from '../Context/GlobalContext';

const Recomendaciones = () => {
  const { agregarAlCarrito } = useGlobal();
  const platos = [
    { id: 1, nombre: "Combo Familiar", precio: 45.00, img: "/img/combo-familiar.jpg" },
    { id: 2, nombre: "1/8 de Pollo a la brasa", precio: 12.00, img: "/img/pollo-especial.jpg" },
    { id: 3, nombre: "Anticuchos + papas", precio: 25.00, img: "/img/anticuchos.jpg" },
  ];

  return (
    <Container className="py-5" id="menu">
      <h2 className="section-title fw-bold mb-5" style={{ color: 'var(--primary-color)' }}>Nuestras Recomendaciones</h2>
      <Row className="justify-content-center">
        {platos.map((plato) => (
          <Col lg={4} md={6} key={plato.id} className="mb-4">
            <Card className="h-100 card-comida border-0">
              <div className="position-relative overflow-hidden">
                <Card.Img 
                  variant="top" 
                  src={plato.img} 
                  style={{ height: '250px', objectFit: 'cover' }}
                  onError={(e) => e.target.src = "https://placehold.co/600x400?text=Combo+Especial"}
                />
                <div className="position-absolute bottom-0 start-0 bg-dark text-white px-4 py-2 fw-bold fs-5 opacity-90">
                  S/ {plato.precio.toFixed(2)}
                </div>
              </div>
              <Card.Body className="text-center p-4">
                <Card.Title className="fw-bold fs-3 mb-3" style={{ fontFamily: 'Oswald' }}>{plato.nombre}</Card.Title>
                <Card.Text className="text-muted mb-4">
                  Ven y disfruta del sabor tradicional que te encanta, preparado con nuestra receta secreta.
                </Card.Text>
                <Button 
                  className="btn-brasa w-100"
                  onClick={() => agregarAlCarrito(plato)}
                >
                  🛒 Añadir al Carrito
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Recomendaciones;
