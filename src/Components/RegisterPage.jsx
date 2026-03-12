import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useGlobal } from '../Context/GlobalContext';

const RegisterPage = () => {
  const { registrarUsuario } = useGlobal();
  const navigate = useNavigate();
  const [datos, setDatos] = useState({
    nombre: '',
    apellido: '',
    tipoDoc: 'DNI',
    numDoc: '',
    email: '',
    password: '',
    confirmPassword: '',
    rol: 'cliente'
  });

  const [error, setError] = useState('');

  const manejarCambio = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
    setError('');
  };

  const validarFormulario = (e) => {
    e.preventDefault();

    if (datos.password !== datos.confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    if (datos.tipoDoc === 'DNI' && datos.numDoc.length !== 8) {
      setError('El DNI debe tener 8 dígitos.');
      return;
    }
    if (datos.tipoDoc === 'CE' && datos.numDoc.length !== 9) {
      setError('El Carnet de Extranjería debe tener 9 dígitos.');
      return;
    }

    const { confirmPassword, ...usuarioAGuardar } = datos;
    registrarUsuario(usuarioAGuardar); 
    alert(`¡Bienvenido ${datos.nombre}! Te has registrado exitosamente.`);
    navigate('/'); 
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg={8}>
          <Card className="border-0 shadow-lg rounded-4 overflow-hidden bg-body">
            <Card.Header className="bg-primary text-white text-center py-4 border-0">
              <h2 className="fw-bold mb-0" style={{ fontFamily: 'Oswald' }}>CREAR CUENTA</h2>
              <p className="small mb-0 opacity-75">Únete a la familia de Pollería D' Elí</p>
            </Card.Header>
            <Card.Body className="p-5">
              
              {error && <Alert variant="danger" className="border-0 shadow-sm">{error}</Alert>}

              <Form onSubmit={validarFormulario}>
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Label className="fw-bold text-secondary opacity-75">Nombre</Form.Label>
                    <Form.Control required name="nombre" className="bg-body text-body" placeholder="" onChange={manejarCambio} />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Label className="fw-bold text-secondary opacity-75">Apellido</Form.Label>
                    <Form.Control required name="apellido" className="bg-body text-body" placeholder="" onChange={manejarCambio} />
                  </Col>
                </Row>

                <Row>
                  <Col md={4} className="mb-3">
                    <Form.Label className="fw-bold text-secondary opacity-75">Documento</Form.Label>
                    <Form.Select name="tipoDoc" className="bg-body text-body" onChange={manejarCambio}>
                      <option value="DNI">DNI</option>
                      <option value="CE">C.E. (Extranjería)</option>
                    </Form.Select>
                  </Col>
                  <Col md={8} className="mb-3">
                    <Form.Label className="fw-bold text-secondary opacity-75">Número de Identidad (DNI/CE)</Form.Label>
                    <Form.Control 
                      required 
                      type="number"
                      name="numDoc" 
                      className="bg-body text-body"
                      placeholder="8 o 9 dígitos" 
                      onChange={manejarCambio} 
                    />
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-bold text-secondary opacity-75">Correo Electrónico</Form.Label>
                  <Form.Control required type="email" name="email" className="bg-body text-body" placeholder="correo@ejemplo.com" onChange={manejarCambio} />
                </Form.Group>

                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Label className="fw-bold text-secondary opacity-75">Contraseña</Form.Label>
                    <Form.Control required type="password" name="password" className="bg-body text-body" placeholder="" onChange={manejarCambio} />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Label className="fw-bold text-secondary opacity-75">Confirmar Contraseña</Form.Label>
                    <Form.Control required type="password" name="confirmPassword" className="bg-body text-body" placeholder="" onChange={manejarCambio} />
                  </Col>
                </Row>

                <Button variant="primary" type="submit" className="w-100 py-3 mt-4 rounded-pill fw-bold fs-5 shadow-sm btn-brasa">
                  Registrarse
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default RegisterPage;
