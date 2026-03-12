import React from 'react';
import { Row, Col, Badge } from 'react-bootstrap';
import { useGlobal } from '../Context/GlobalContext';
import { estaMesaOcupada } from '../Utils/reservasUtils';

const MapaMesas = ({ consulta, mesaSeleccionada, alSeleccionarMesa, numPersonas }) => {
  const { reservas } = useGlobal();
  
  const mesasConfig = [
    { id: 1, capacidad: 2 }, { id: 2, capacidad: 2 }, { id: 3, capacidad: 2 }, { id: 4, capacidad: 2 },
    { id: 5, capacidad: 4 }, { id: 6, capacidad: 4 }, { id: 7, capacidad: 4 }, { id: 8, capacidad: 4 },
    { id: 9, capacidad: 4 }, { id: 10, capacidad: 4 }
  ];

  return (
    <div className="card p-4 shadow-lg border border-primary border-opacity-10 rounded-4 h-100 bg-body hover-lift">
      <h4 className="fw-bold mb-2 text-body" style={{ fontFamily: 'Oswald' }}>🪑 PLANO DE MESAS</h4>
      <p className="small text-secondary opacity-75 mb-4">Mostrando disponibilidad para las {consulta.hora || '--:--'} ({consulta.duracion}h de estancia).</p>
      
      <Row className="g-3">
        {mesasConfig.map((mesa) => {
          const ocupada = estaMesaOcupada(mesa.id, consulta, reservas);
          const seleccionada = mesaSeleccionada === mesa.id;
          const capacidadSuficiente = mesa.capacidad >= numPersonas;

          return (
            <Col key={mesa.id} xs={6} md={4} lg={3}>
              <div 
                onClick={() => !ocupada && capacidadSuficiente && alSeleccionarMesa(mesa.id)}
                className={`d-flex flex-column align-items-center justify-content-center p-2 rounded-4 border-2 shadow-sm ${
                  ocupada ? 'bg-secondary-subtle border-secondary opacity-50' : 
                  seleccionada ? 'bg-primary border-primary text-white' :
                  !capacidadSuficiente ? 'bg-warning-subtle border-warning' :
                  'bg-body border-success text-success cursor-pointer shadow-hover'
                }`}
                style={{ 
                  height: '110px', 
                  transition: 'all 0.2s ease',
                  cursor: ocupada ? 'not-allowed' : 'pointer'
                }}
              >
                <span className="fw-bold fs-3">M-{mesa.id}</span>
                <Badge bg={seleccionada ? "white" : "dark"} className={seleccionada ? "text-primary" : ""}>
                  Cap: {mesa.capacidad}
                </Badge>
                {ocupada && <div className="fw-bold mt-1 text-uppercase text-danger" style={{fontSize: '9px'}}>Ocupada</div>}
              </div>
            </Col>
          );
        })}
      </Row>

      <div className="mt-4 pt-3 border-top border-secondary border-opacity-25 d-flex flex-wrap gap-2 justify-content-center small fw-bold">
        <Badge bg="success" className="p-2">Disponible</Badge>
        <Badge bg="primary" className="p-2">Seleccionada</Badge>
        <Badge bg="secondary" className="p-2">Ocupada / Cruce</Badge>
        <Badge bg="warning" text="dark" className="p-2">Capacidad insuficiente</Badge>
      </div>
    </div>
  );
};


export default MapaMesas;
