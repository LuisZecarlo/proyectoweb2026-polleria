import React from 'react';
import { Navbar, Nav, Container, Button, Badge, Dropdown } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useGlobal } from '../Context/GlobalContext';

const CustomNavbar = () => {
  const { usuarioActual, logout, carrito, tema, toggleTema } = useGlobal();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Navbar expand="lg" className="navbar-polleria sticky-top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <img
            src="/img/logo.png" 
            alt="Logo"
            width="50"
            height="50"
            className="d-inline-block align-top me-2"
            onError={(e) => e.target.src = "https://placehold.co/100?text=LOGO"}
          />
          <span className={`fw-bold fs-3 ${tema === 'light' ? 'text-dark' : 'text-white'}`} style={{ fontFamily: 'Oswald' }}>
            POLLERÍA <span style={{ color: 'var(--secondary-color)' }}>D' ELÍ</span>
          </span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" className={tema === 'light' ? 'bg-light' : 'bg-secondary'} />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto me-3 fw-semibold text-uppercase" style={{ fontSize: '0.9rem' }}>
            <Nav.Link as={Link} to="/" className="nav-link-polleria">Inicio</Nav.Link>
            <Nav.Link as={Link} to="/menu" className="nav-link-polleria">Menú</Nav.Link>
            <Nav.Link as={Link} to="/reservas" className="nav-link-polleria">Reservas</Nav.Link>
            <Nav.Link as={Link} to="/pedidos" className="nav-link-polleria">Pedidos</Nav.Link>

            {/* Solo se muestra "PANEL ADMIN" si el usuario es ADMIN */}
            {usuarioActual && usuarioActual.rol === 'admin' && (
              <Nav.Link as={Link} to="/admin" className="text-warning fw-bold nav-link-polleria">ADMIN</Nav.Link>
            )}
          </Nav>

          <div className="d-flex align-items-center gap-2">
            {/* Botón Cambio de Tema */}
            <Button 
              variant={tema === 'light' ? 'outline-dark' : 'outline-light'} 
              onClick={toggleTema} 
              className="rounded-circle p-2 d-flex align-items-center justify-content-center border-0 shadow-sm"
              title={tema === 'light' ? 'Activar Modo Oscuro' : 'Activar Modo Claro'}
              style={{ width: '40px', height: '40px' }}
            >
              {tema === 'light' ? <i className="bi bi-moon-stars-fill fs-5"></i> : <i className="bi bi-sun-fill fs-5 text-warning"></i>}
            </Button>
            {/* Botón Carrito */}
            <Button as={Link} to="/pedidos" variant="outline-warning" className="rounded-pill position-relative px-3 border-2 fw-bold">
              🛒 <span className="d-none d-md-inline ms-1">Carrito</span>
              {carrito.length > 0 && (
                <Badge pill bg="danger" className="position-absolute top-0 start-100 translate-middle">
                  {carrito.length}
                </Badge>
              )}
            </Button>

            {!usuarioActual ? (
              <Button as={Link} to="/login" className="btn-brasa px-4">
                Ingresar
              </Button>
            ) : (
              <Dropdown align="end">
                <Dropdown.Toggle variant="warning" className="rounded-pill px-4 fw-bold">
                  👤 {usuarioActual.nombre}
                </Dropdown.Toggle>
                <Dropdown.Menu className="border-0 shadow-lg rounded-3 mt-2">
                  <Dropdown.Item className="small text-muted mb-2">Rol: {usuarioActual.rol.toUpperCase()}</Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item as={Link} to="/perfil">Mi Perfil</Dropdown.Item>
                  <Dropdown.Item onClick={handleLogout} className="text-danger">Cerrar Sesión</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};


export default CustomNavbar;
