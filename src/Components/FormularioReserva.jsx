import React, { useState } from 'react';
import { Form, Button, Alert, Col } from 'react-bootstrap';
import { useGlobal } from '../Context/GlobalContext';

const FormularioReserva = ({ alAgregarReserva, mesaSeleccionada, onCambioConsulta }) => {
  const { usuarioActual } = useGlobal();
  const [datos, setDatos] = useState({
    nombre: usuarioActual ? `${usuarioActual.nombre} ${usuarioActual.apellido}` : '',
    numDoc: usuarioActual?.numDoc || '',
    fecha: '',
    hora: '',
    personas: 1,
    duracion: 1.5 // Duración por defecto 1.5 horas
  });

  const [errorTiempo, setErrorTiempo] = useState('');
  const hoy = new Date().toISOString().split('T')[0];

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    const nuevosDatos = { ...datos, [name]: value };
    setDatos(nuevosDatos);
    setErrorTiempo('');

    // Validar si la hora ya pasó (solo si la fecha es hoy)
    if (nuevosDatos.fecha === hoy && name === 'hora') {
      const ahora = new Date();
      const [h, m] = value.split(':');
      const horaReserva = new Date();
      horaReserva.setHours(parseInt(h), parseInt(m), 0);

      if (horaReserva <= ahora) {
        setErrorTiempo('La hora seleccionada ya pasó. Elige un horario futuro.');
        return;
      }
    }
    
    onCambioConsulta({ 
      fecha: nuevosDatos.fecha, 
      hora: nuevosDatos.hora, 
      personas: nuevosDatos.personas,
      duracion: parseFloat(nuevosDatos.duracion)
    });
  };

  const enviarFormulario = (e) => {
    e.preventDefault();
    if (errorTiempo) return;
    if (!mesaSeleccionada) {
      alert("Por favor, selecciona una mesa disponible en el mapa.");
      return;
    }
    alAgregarReserva({ ...datos, idMesa: mesaSeleccionada });
    setDatos({ ...datos, fecha: '', hora: '', personas: 1, duracion: 1.5 });
  };

  return (
    <div className="card p-4 shadow-lg border border-primary border-opacity-10 rounded-4 mb-4 bg-body hover-lift">
      <h3 className="fw-bold text-primary mb-4" style={{ fontFamily: 'Oswald' }}>📝 RESERVAR MESA</h3>
      <Form onSubmit={enviarFormulario}>
        <div className="row">
          <Col md={6} className="mb-3">
            <Form.Label className="fw-bold small text-body opacity-75">Fecha (Solo hoy o futuro)</Form.Label>
            <Form.Control type="date" name="fecha" min={hoy} value={datos.fecha} onChange={manejarCambio} required className="bg-body text-body" />
          </Col>
          <Col md={6} className="mb-3">
            <Form.Label className="fw-bold small text-body opacity-75">Hora de Inicio (24h)</Form.Label>
            <Form.Select name="hora" value={datos.hora} onChange={manejarCambio} required className="bg-body text-body">
              <option value="">Seleccione...</option>
              <option value="12:00">12:00</option>
              <option value="13:00">13:00</option>
              <option value="14:00">14:00</option>
              <option value="15:00">15:00</option>
              <option value="16:00">16:00</option>
              <option value="17:00">17:00</option>
              <option value="18:00">18:00</option>
              <option value="19:00">19:00</option>
              <option value="20:00">20:00</option>
              <option value="21:00">21:00</option>
              <option value="22:00">22:00</option>
            </Form.Select>
          </Col>
        </div>

        {errorTiempo && <Alert variant="danger" className="py-2 small mb-3 border-0 shadow-sm">{errorTiempo}</Alert>}

        <div className="row">
          <Col md={6} className="mb-3">
            <Form.Label className="fw-bold small text-body opacity-75">Tiempo de Estancia</Form.Label>
            <Form.Select name="duracion" value={datos.duracion} onChange={manejarCambio} required className="bg-body text-body">
              <option value="1">1 Hora</option>
              <option value="1.5">1.5 Horas</option>
              <option value="2">2 Horas</option>
            </Form.Select>
          </Col>
          <Col md={6} className="mb-3">
            <Form.Label className="fw-bold small text-body opacity-75">¿Cuántas personas?</Form.Label>
            <Form.Control type="number" name="personas" min="1" max="4" value={datos.personas} onChange={manejarCambio} required className="bg-body text-body" />
          </Col>
        </div>

        <div className="bg-body-tertiary p-3 rounded-3 mb-4 text-center border border-secondary border-opacity-25">
          <span className="fw-bold text-body">Mesa seleccionada: </span>
          {mesaSeleccionada ? (
            <span className="text-primary fs-5 fw-bold">MESA {mesaSeleccionada}</span>
          ) : (
            <span className="text-secondary opacity-50">Toca una mesa en el mapa</span>
          )}
        </div>

        <Button 
          variant="primary" type="submit" 
          className="w-100 py-3 rounded-pill fw-bold shadow-sm btn-brasa"
          disabled={!mesaSeleccionada || !!errorTiempo}
        >
          Confirmar Mi Reserva
        </Button>
      </Form>
    </div>
  );
};

export default FormularioReserva;
