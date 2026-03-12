import React from 'react';
import { Container, Row, Col, Card, Button, Nav, Tab } from 'react-bootstrap';
import { useGlobal } from '../Context/GlobalContext';

const MenuPage = () => {
  const { agregarAlCarrito, menu, cargando } = useGlobal();

  // Agrupar platos por categoría
  const menuData = menu.reduce((acc, plato) => {
    const { categoria } = plato;
    if (!acc[categoria]) acc[categoria] = [];
    acc[categoria].push(plato);
    return acc;
  }, {});

  const categorias = [
    { key: 'brasas', label: '🔥 AL POLLO' },
    { key: 'parrillas', label: '🥩 PARRILLAS' },
    { key: 'ensaladas', label: '🥗 ENSALADAS' },
    { key: 'bebidas', label: '🥤 BEBIDAS' }
  ];

  if (cargando) return <div className="text-center py-5">Cargando nuestra carta...</div>;

  return (
    <Container className="py-5 min-vh-100">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold section-title" style={{ color: 'var(--primary-color)' }}>Nuestra Carta</h1>
        <p className="lead text-muted mt-3">Explora los sabores tradicionales de Pollería D' Elí</p>
      </div>

      <Tab.Container id="menu-tabs" defaultActiveKey="brasas">
        <Nav className="justify-content-center mb-5 gap-3 flex-wrap">
          {categorias.map(cat => (
            <Nav.Item key={cat.key}>
              <Nav.Link 
                eventKey={cat.key} 
                className="rounded-pill px-4 fw-bold shadow-sm nav-link-menu"
              >
                {cat.label}
              </Nav.Link>
            </Nav.Item>
          ))}
        </Nav>

        <Tab.Content>
          {categorias.map((cat) => (
            <Tab.Pane eventKey={cat.key} key={cat.key}>
              <Row>
                {(!menuData[cat.key] || menuData[cat.key].length === 0) ? (
                  <Col className="text-center py-5 text-muted">No hay productos en esta categoría por ahora.</Col>
                ) : (
                  menuData[cat.key].map((plato) => (
                    <Col lg={3} md={4} sm={6} key={plato.id} className="mb-4">
                      <Card className="h-100 card-comida border-0">
                        <div className="position-relative overflow-hidden">
                          <Card.Img 
                            variant="top" 
                            src={plato.img} 
                            onError={(e) => e.target.src = "https://placehold.co/600x400?text=Imagen+Próximamente"}
                          />
                          <div className="position-absolute top-0 end-0 bg-warning text-dark px-3 py-1 fw-bold fs-5 shadow-sm rounded-bottom-start">
                            S/ {parseFloat(plato.precio).toFixed(2)}
                          </div>
                        </div>
                        <Card.Body className="d-flex flex-column text-center">
                          <Card.Title className="fw-bold fs-5 mb-2" style={{ fontFamily: 'Oswald' }}>{plato.nombre}</Card.Title>
                          <Card.Text className="text-muted small flex-grow-1">
                            {plato.desc}
                          </Card.Text>
                          <Button 
                            className="btn-brasa w-100 mt-3"
                            onClick={() => agregarAlCarrito(plato)}
                          >
                            🛒 Agregar
                          </Button>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))
                )}
              </Row>
            </Tab.Pane>
          ))}
        </Tab.Content>
      </Tab.Container>

      {/* Estilos específicos para los tabs del menú */}
      <style>{`
        .nav-link-menu {
          color: var(--text-main);
          background: white;
          border: 2px solid var(--primary-color) !important;
          transition: var(--transition);
        }
        .nav-link-menu.active {
          background-color: var(--primary-color) !important;
          color: white !important;
          border-color: var(--primary-color) !important;
        }
        .rounded-bottom-start {
          border-bottom-left-radius: 15px;
        }
      `}</style>
    </Container>
  );
};


export default MenuPage;
