import React, { useState } from 'react';
import { Container, Row, Col, Card, Table, Badge, Tab, Nav, Button, Modal, Form } from 'react-bootstrap';
import { useGlobal } from '../Context/GlobalContext';

const PerfilPage = () => {
  const { 
    usuarioActual: usuario, 
    reservas, 
    historialPedidos: pedidos, 
    cancelarReserva: onCancelarReserva, 
    actualizarPedido: onActualizarPedido 
  } = useGlobal();

  const esEmpleado = usuario.rol === 'empleado' || usuario.rol === 'admin';
  const [pedidoParaBoleta, setPedidoParaBoleta] = useState(null);

  const misReservas = esEmpleado ? reservas : reservas.filter(r => r.numDoc === usuario.numDoc);
  const misPedidos = esEmpleado ? pedidos : pedidos.filter(p => p.usuarioEmail === usuario.email);

  // Función para imprimir la boleta
  const imprimirBoleta = () => {
    window.print();
  };

  return (
    <Container className="py-5 min-vh-100">
      {/* Estilos para la Boleta en Impresión */}
      <style>{`
        @media print {
          body * { visibility: hidden; }
          .seccion-boleta, .seccion-boleta * { visibility: visible; }
          .seccion-boleta { position: absolute; left: 0; top: 0; width: 100%; }
          .no-print { display: none !important; }
        }
      `}</style>

      <Row className="mb-4 no-print">
        <Col>
          <div className="bg-primary text-white p-5 rounded-4 shadow-lg d-flex justify-content-between align-items-center">
            <div>
              <h1 className="fw-bold mb-1" style={{ fontFamily: 'Oswald' }}>MI PERFIL</h1>
              <p className="mb-0 opacity-75">{usuario.nombre} {usuario.apellido} | {usuario.email}</p>
            </div>
            <Badge bg="warning" text="dark" className="p-2 px-3 fs-6 text-uppercase fw-bold">{usuario.rol}</Badge>
          </div>
        </Col>
      </Row>

      <Tab.Container defaultActiveKey="reservas">
        <Row className="no-print">
          <Col lg={3} className="mb-4">
            <Nav variant="pills" className="flex-column bg-body shadow-sm rounded-4 p-2 border border-secondary border-opacity-25">
              <Nav.Item><Nav.Link eventKey="reservas" className="py-3 fw-bold nav-link-custom">📅 Reservas</Nav.Link></Nav.Item>
              <Nav.Item><Nav.Link eventKey="pedidos" className="py-3 fw-bold nav-link-custom">📦 Pedidos Delivery</Nav.Link></Nav.Item>
            </Nav>
          </Col>

          <Col lg={9}>
            <Tab.Content>
              {/* TAB RESERVAS */}
              <Tab.Pane eventKey="reservas">
                <Card className="border-0 shadow-sm rounded-4 overflow-hidden bg-body">
                  <Card.Header className="bg-body py-3 px-4 border-bottom border-secondary border-opacity-25 d-flex justify-content-between align-items-center">
                    <h4 className="fw-bold mb-0 text-body" style={{ fontFamily: 'Oswald' }}>LISTADO DE RESERVAS</h4>
                  </Card.Header>
                  <Table responsive hover className="mb-0 align-middle text-body">
                    <thead className="bg-body-tertiary">
                      <tr>
                        <th className="px-4 py-3">Cliente / Mesa</th>
                        <th className="py-3">Fecha y Hora</th>
                        <th className="py-3">Estado</th>
                        <th className="text-center py-3">Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {misReservas.map((r, i) => (
                        <tr key={i} className="border-secondary border-opacity-10">
                          <td className="px-4">
                            <div className="fw-bold">{r.nombre}</div>
                            <small className="badge bg-primary opacity-75">Mesa {r.idMesa}</small>
                          </td>
                          <td>{r.fecha} <br/> {r.hora}</td>
                          <td>
                            <Badge bg={r.estado === 'Cancelada' ? 'secondary' : 'success'}>{r.estado}</Badge>
                          </td>
                          <td className="text-center">
                            {!esEmpleado && r.estado !== 'Cancelada' && (
                              <Button variant="outline-primary" size="sm" onClick={() => onCancelarReserva(r.id)}>Cancelar</Button>
                            )}
                            {esEmpleado && <span className="small text-secondary opacity-75">Gestión Admin</span>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </Card>
              </Tab.Pane>

              {/* TAB PEDIDOS */}
              <Tab.Pane eventKey="pedidos">
                <Card className="border-0 shadow-sm rounded-4 overflow-hidden bg-body">
                  <Card.Header className="bg-body py-3 px-4 border-bottom border-secondary border-opacity-25">
                    <h4 className="fw-bold mb-0 text-body" style={{ fontFamily: 'Oswald' }}>MIS COMPRAS Y PEDIDOS</h4>
                  </Card.Header>
                  <Table responsive hover className="mb-0 align-middle text-body">
                    <thead className="bg-body-tertiary">
                      <tr>
                        <th className="px-4 py-3">Pedido / Total</th>
                        <th className="py-3">Dirección</th>
                        <th className="py-3">Estado</th>
                        <th className="text-center py-3">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {misPedidos.map((p, i) => (
                        <tr key={i} className="border-secondary border-opacity-10">
                          <td className="px-4">
                            <div className="fw-bold">ID: #{p.id.toString().slice(-4)}</div>
                            <div className="text-primary fw-bold small">S/ {p.total.toFixed(2)}</div>
                          </td>
                          <td><small className="opacity-75">{p.direccion}</small></td>
                          <td>
                            {esEmpleado ? (
                              <Form.Select size="sm" className="bg-body text-body" value={p.estado} onChange={(e) => onActualizarPedido(p.id, e.target.value)}>
                                <option>Pendiente</option>
                                <option>Preparando</option>
                                <option>En Camino</option>
                                <option>Entregado</option>
                                <option>Cancelado</option>
                              </Form.Select>
                            ) : (
                              <Badge bg="info" text="dark">{p.estado}</Badge>
                            )}
                          </td>
                          <td className="text-center">
                            <Button variant="outline-primary" size="sm" onClick={() => setPedidoParaBoleta(p)}>🧾 Ver Boleta</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </Card>
              </Tab.Pane>
            </Tab.Content>
          </Col>
        </Row>
      </Tab.Container>

      {/* MODAL DE BOLETA (VISTA PREVIA E IMPRESIÓN) */}
      <Modal show={!!pedidoParaBoleta} onHide={() => setPedidoParaBoleta(null)} size="md" centered className="no-print">
        <Modal.Header closeButton className="bg-body text-body border-0 shadow-sm">
          <Modal.Title className="fw-bold" style={{ fontFamily: 'Oswald' }}>BOLETA DE VENTA</Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-0 bg-body">
          {pedidoParaBoleta && (
            <div className="seccion-boleta p-4 font-monospace text-body">
              <div className="text-center mb-4 border-bottom border-secondary border-opacity-25 pb-3">
                <h3 className="fw-bold mb-0">POLLERÍA D' ELÍ</h3>
                <p className="small mb-0">RUC: 20600000001</p>
                <p className="small mb-0">Av. Central 123, Lima</p>
                <p className="small mb-0">Telf: (01) 234-5678</p>
              </div>
              
              <div className="mb-3">
                <p className="mb-1"><strong>Boleta N°:</strong> {pedidoParaBoleta.id.toString().slice(-6)}</p>
                <p className="mb-1"><strong>Fecha:</strong> {pedidoParaBoleta.fecha}</p>
                <p className="mb-1"><strong>Cliente:</strong> {pedidoParaBoleta.nombre}</p>
                <p className="mb-1"><strong>Dirección:</strong> {pedidoParaBoleta.direccion}</p>
              </div>

              <Table borderless size="sm" className="mb-3 text-body">
                <thead className="border-top border-bottom border-secondary border-opacity-25">
                  <tr>
                    <th>DESCRIPCIÓN</th>
                    <th className="text-end">PRECIO</th>
                  </tr>
                </thead>
                <tbody>
                  {pedidoParaBoleta.productos.map((prod, idx) => (
                    <tr key={idx}>
                      <td>1 x {prod.nombre}</td>
                      <td className="text-end">S/ {prod.precio.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              <div className="text-end border-top border-secondary border-opacity-25 pt-2">
                <h5 className="fw-bold">TOTAL: S/ {pedidoParaBoleta.total.toFixed(2)}</h5>
                <p className="small">MÉTODO DE PAGO: {pedidoParaBoleta.metodoPago}</p>
              </div>

              <div className="text-center mt-4 pt-3 border-top border-secondary border-opacity-25 small">
                <p className="mb-0">¡Gracias por su preferencia!</p>
                <p>Vuelva pronto a saborear lo mejor.</p>
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer className="bg-body border-0 no-print">
          <Button variant="secondary" onClick={() => setPedidoParaBoleta(null)}>Cerrar</Button>
          <Button variant="primary" className="btn-brasa" onClick={imprimirBoleta}>🖨️ Imprimir / Guardar PDF</Button>
        </Modal.Footer>
      </Modal>

      <style>{`
        .nav-link-custom {
          color: var(--bs-body-color);
          opacity: 0.7;
          transition: all 0.3s;
        }
        .nav-link-custom.active {
          background-color: var(--primary-color) !important;
          color: white !important;
          opacity: 1;
        }
        .nav-link-custom:hover:not(.active) {
          color: var(--primary-color);
          opacity: 1;
          background-color: rgba(13, 110, 253, 0.1);
        }
      `}</style>
    </Container>
  );
};

export default PerfilPage;
