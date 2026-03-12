import React, { useRef, useState } from 'react';
import { Container, Table, Card, Row, Col, Badge, Button, Modal, Form, Tabs, Tab } from 'react-bootstrap';
import { useGlobal } from '../Context/GlobalContext';
import { SeguridadProtocolo } from '../Utils/SecurityModel';

const AdminDashboard = () => {
  const { 
    usuariosRegistrados: usuarios, 
    usuarioActual,
    clientes, 
    reservas, 
    menu, 
    agregarPlato, 
    editarPlato, 
    eliminarPlato,
    registrarUsuario,
    editarUsuario,
    eliminarUsuario,
    importarDatos: onImportar 
  } = useGlobal();

  // Instanciar el protocolo de seguridad para el usuario actual
  const userPermisos = SeguridadProtocolo.crearUsuario(usuarioActual);
  
  const fileInputRef = useRef(null);
  
  // Estados para Empleados
  const [showModalEmp, setShowModalEmp] = useState(false);
  const [editandoEmpleado, setEditandoEmpleado] = useState(null);
  const [nuevoEmpleado, setNuevoEmpleado] = useState({
    nombre: '', apellido: '', email: '', numDoc: '', password: '', rol: 'empleado'
  });

  // Estados para Menú
  const [showModalMenu, setShowModalMenu] = useState(false);
  const [editandoPlato, setEditandoPlato] = useState(null);
  const [platoForm, setPlatoForm] = useState({
    nombre: '', categoria: 'brasas', precio: '', desc: '', img: ''
  });

  const empleados = usuarios.filter(u => u.rol === 'empleado' || u.rol === 'admin');

  const manejarRegistroEmpleado = async (e) => {
    e.preventDefault();
    
    // VALIDACIÓN DE SEGURIDAD (POO)
    if (!userPermisos.obtenerPermisos().includes("GESTIONAR_PERSONAL")) {
      alert("Error: No tienes permisos para gestionar personal.");
      return;
    }

    if (editandoEmpleado) {
      await editarUsuario(editandoEmpleado.id, { ...nuevoEmpleado });
      alert("Empleado actualizado con éxito.");
    } else {
      await registrarUsuario({ ...nuevoEmpleado, creadoPorAdmin: true });
      alert("Empleado registrado con éxito.");
    }
    cerrarModalEmp();
  };

  const cerrarModalEmp = () => {
    setShowModalEmp(false);
    setEditandoEmpleado(null);
    setNuevoEmpleado({ nombre: '', apellido: '', email: '', numDoc: '', password: '', rol: 'empleado' });
  };

  const prepararEdicionEmp = (emp) => {
    setEditandoEmpleado(emp);
    setNuevoEmpleado(emp);
    setShowModalEmp(true);
  };

  const manejarGuardarPlato = async (e) => {
    e.preventDefault();
    const datos = { ...platoForm, precio: parseFloat(platoForm.precio) };
    
    if (editandoPlato) {
      await editarPlato(editandoPlato.id, datos);
      alert("Plato actualizado.");
    } else {
      await agregarPlato({ ...datos, id: Date.now() });
      alert("Plato añadido a la carta.");
    }
    
    cerrarModalMenu();
  };

  const cerrarModalMenu = () => {
    setShowModalMenu(false);
    setEditandoPlato(null);
    setPlatoForm({ nombre: '', categoria: 'brasas', precio: '', desc: '', img: '' });
  };

  const prepararEdicion = (plato) => {
    setEditandoPlato(plato);
    setPlatoForm(plato);
    setShowModalMenu(true);
  };

  const exportarJSON = () => {
    const dataStr = JSON.stringify({ usuarios, clientes, reservas, menu }, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', `Respaldo_Deli_${new Date().toLocaleDateString()}.json`);
    linkElement.click();
  };

  return (
    <Container className="py-5 min-vh-100">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <h2 className="display-5 fw-bold text-dark mb-0">Centro de Control</h2>
        <div className="d-flex gap-3 mt-3 mt-lg-0">
          <Button variant="primary" className="fw-bold shadow-sm rounded-pill px-4" onClick={exportarJSON}>
            📥 Descargar Respaldo
          </Button>
          <Button variant="success" className="fw-bold shadow-sm rounded-pill px-4" onClick={() => fileInputRef.current.click()}>
            📤 Cargar Respaldo
          </Button>
          <input type="file" ref={fileInputRef} className="d-none" accept=".json" onChange={(e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (event) => onImportar(JSON.parse(event.target.result));
            reader.readAsText(file);
          }} />
        </div>
      </div>

      <Row className="mb-5">
        <Col md={3} className="mb-3">
          <Card className="border-0 shadow-sm bg-danger text-white rounded-4 h-100">
            <Card.Body className="p-4">
              <h6 className="text-uppercase opacity-75 small">Clientes</h6>
              <h2 className="fw-bold mb-0">{clientes.length}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="border-0 shadow-sm bg-dark text-white rounded-4 h-100">
            <Card.Body className="p-4">
              <h6 className="text-uppercase opacity-75 small">Personal</h6>
              <h2 className="fw-bold mb-0">{empleados.length}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="border-0 shadow-sm bg-primary text-white rounded-4 h-100">
            <Card.Body className="p-4">
              <h6 className="text-uppercase opacity-75 small">Carta</h6>
              <h2 className="fw-bold mb-0">{menu.length} platos</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="border-0 shadow-sm bg-warning text-dark rounded-4 h-100">
            <Card.Body className="p-4">
              <h6 className="text-uppercase opacity-75 small">Reservas</h6>
              <h2 className="fw-bold mb-0">{reservas.length}</h2>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Tabs defaultActiveKey="menu" className="mb-4 custom-tabs">
        {/* PESTAÑA GESTIÓN DE CARTA */}
        <Tab eventKey="menu" title="🍽️ Gestión de Carta">
          <Card className="border-0 shadow-sm rounded-4 overflow-hidden mt-3">
            <div className="bg-primary p-3 px-4 d-flex justify-content-between align-items-center">
              <h5 className="text-white fw-bold mb-0">Platos y Bebidas</h5>
              <Button variant="light" size="sm" className="fw-bold rounded-pill" onClick={() => setShowModalMenu(true)}>
                ➕ Añadir Plato
              </Button>
            </div>
            <Table responsive hover className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th className="px-4">Imagen</th>
                  <th>Nombre</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th className="text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {menu.map((plato) => (
                  <tr key={plato.id} className="align-middle">
                    <td className="px-4">
                      <img src={plato.img} alt={plato.nombre} style={{ width: '50px', height: '50px', objectFit: 'cover' }} className="rounded-3 shadow-sm" />
                    </td>
                    <td className="fw-bold">{plato.nombre}</td>
                    <td><Badge bg="secondary" className="text-uppercase">{plato.categoria}</Badge></td>
                    <td className="fw-bold text-primary">S/ {parseFloat(plato.precio).toFixed(2)}</td>
                    <td className="text-center">
                      <Button variant="outline-primary" size="sm" className="me-2 rounded-pill" onClick={() => prepararEdicion(plato)}>✏️</Button>
                      <Button variant="outline-danger" size="sm" className="rounded-pill" onClick={() => { if(window.confirm('¿Eliminar plato?')) eliminarPlato(plato.id) }}>🗑️</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </Tab>

        {/* PESTAÑA GESTIÓN DE PERSONAL */}
        <Tab eventKey="personal" title="👥 Personal">
          <Card className="border-0 shadow-sm rounded-4 overflow-hidden mt-3">
            <div className="bg-dark p-3 px-4 d-flex justify-content-between align-items-center">
              <h5 className="text-white fw-bold mb-0">Equipo de Trabajo</h5>
              <Button variant="light" size="sm" className="fw-bold rounded-pill" onClick={() => setShowModalEmp(true)}>
                ➕ Nuevo Empleado
              </Button>
            </div>
            <Table responsive hover className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th className="px-4">Nombre</th>
                  <th>Correo</th>
                  <th>Rol</th>
                  <th className="text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {empleados.map((emp) => (
                  <tr key={emp.id} className="align-middle">
                    <td className="px-4 fw-semibold">{emp.nombre} {emp.apellido}</td>
                    <td>{emp.email}</td>
                    <td><Badge bg={emp.rol === 'admin' ? 'danger' : 'info'}>{emp.rol.toUpperCase()}</Badge></td>
                    <td className="text-center">
                      <Button variant="outline-primary" size="sm" className="me-2 rounded-pill" onClick={() => prepararEdicionEmp(emp)}>✏️</Button>
                      <Button variant="outline-danger" size="sm" className="rounded-pill" onClick={() => { if(window.confirm('¿Eliminar empleado?')) eliminarUsuario(emp.id) }}>🗑️</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </Tab>

        {/* PESTAÑA DIRECTORIO DE CLIENTES */}
        <Tab eventKey="clientes" title="📱 Clientes">
          <Card className="border-0 shadow-sm rounded-4 overflow-hidden mt-3">
            <div className="bg-danger p-3 px-4">
              <h5 className="text-white fw-bold mb-0">Base de Datos de Clientes</h5>
            </div>
            <Table responsive hover className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th className="px-4">Cliente</th>
                  <th>Email</th>
                  <th>DNI/CE</th>
                </tr>
              </thead>
              <tbody>
                {clientes.map((cli, i) => (
                  <tr key={i} className="align-middle">
                    <td className="px-4">{cli.nombre} {cli.apellido}</td>
                    <td>{cli.email}</td>
                    <td><Badge bg="secondary">{cli.numDoc}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </Tab>
      </Tabs>

      {/* MODAL PARA GESTIÓN DE EMPLEADO (REGISTRAR/EDITAR) */}
      <Modal show={showModalEmp} onHide={cerrarModalEmp} centered>
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold">
            {editandoEmpleado ? 'Editar Empleado' : 'Registrar Nuevo Empleado'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={manejarRegistroEmpleado}>
            <Row>
              <Col md={6} className="mb-3">
                <Form.Label>Nombre</Form.Label>
                <Form.Control required value={nuevoEmpleado.nombre} onChange={(e) => setNuevoEmpleado({...nuevoEmpleado, nombre: e.target.value})} />
              </Col>
              <Col md={6} className="mb-3">
                <Form.Label>Apellido</Form.Label>
                <Form.Control required value={nuevoEmpleado.apellido} onChange={(e) => setNuevoEmpleado({...nuevoEmpleado, apellido: e.target.value})} />
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>Correo Electrónico</Form.Label>
              <Form.Control required type="email" value={nuevoEmpleado.email} onChange={(e) => setNuevoEmpleado({...nuevoEmpleado, email: e.target.value})} />
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label>Contraseña {editandoEmpleado && <span className="text-muted small">(Dejar igual o cambiar si se olvidó)</span>}</Form.Label>
              <Form.Control required type="text" value={nuevoEmpleado.password} onChange={(e) => setNuevoEmpleado({...nuevoEmpleado, password: e.target.value})} />
            </Form.Group>
            <Button variant="dark" type="submit" className="w-100 fw-bold py-2 rounded-pill">
              {editandoEmpleado ? 'Actualizar Datos' : 'Guardar Empleado'}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      {/* MODAL PARA GESTIÓN DE PLATO (AGREGAR/EDITAR) */}
      <Modal show={showModalMenu} onHide={cerrarModalMenu} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold">
            {editandoPlato ? 'Editar Plato' : 'Añadir Nuevo Plato a la Carta'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={manejarGuardarPlato}>
            <Row>
              <Col md={8}>
                <Form.Group className="mb-3">
                  <Form.Label>Nombre del Plato/Bebida</Form.Label>
                  <Form.Control required value={platoForm.nombre} onChange={(e) => setPlatoForm({...platoForm, nombre: e.target.value})} />
                </Form.Group>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Categoría</Form.Label>
                      <Form.Select value={platoForm.categoria} onChange={(e) => setPlatoForm({...platoForm, categoria: e.target.value})}>
                        <option value="brasas">🔥 Al Pollo</option>
                        <option value="parrillas">🥩 Parrillas</option>
                        <option value="ensaladas">🥗 Ensaladas</option>
                        <option value="bebidas">🥤 Bebidas</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Precio (S/)</Form.Label>
                      <Form.Control required type="number" step="0.1" value={platoForm.precio} onChange={(e) => setPlatoForm({...platoForm, precio: e.target.value})} />
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Label>Descripción corta</Form.Label>
                  <Form.Control as="textarea" rows={2} value={platoForm.desc} onChange={(e) => setPlatoForm({...platoForm, desc: e.target.value})} />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>URL de la Imagen</Form.Label>
                  <Form.Control required placeholder="https://ejemplo.com/foto.jpg" value={platoForm.img} onChange={(e) => setPlatoForm({...platoForm, img: e.target.value})} />
                  <Form.Text className="text-muted small">Puedes usar una URL de internet o una ruta local como /img/menu/plato.jpg</Form.Text>
                </Form.Group>
              </Col>
              <Col md={4} className="d-flex flex-column align-items-center justify-content-center bg-light rounded-4">
                <p className="small text-muted mb-2">Vista Previa</p>
                <img 
                  src={platoForm.img || 'https://placehold.co/400x400?text=Sin+Imagen'} 
                  alt="Vista previa" 
                  className="img-fluid rounded-4 shadow-sm"
                  onError={(e) => e.target.src = 'https://placehold.co/400x400?text=Imagen+No+Válida'}
                />
              </Col>
            </Row>
            <hr />
            <div className="text-end">
              <Button variant="secondary" className="me-2 rounded-pill" onClick={cerrarModalMenu}>Cancelar</Button>
              <Button variant="primary" type="submit" className="fw-bold px-4 rounded-pill">
                {editandoPlato ? 'Actualizar Cambios' : 'Guardar en la Carta'}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      <style>{`
        .custom-tabs .nav-link {
          color: #6c757d;
          font-weight: 600;
          border: none;
          padding: 10px 20px;
        }
        .custom-tabs .nav-link.active {
          color: #0d6efd;
          border-bottom: 3px solid #0d6efd !important;
          background: transparent;
        }
      `}</style>
    </Container>
  );
};

export default AdminDashboard;
