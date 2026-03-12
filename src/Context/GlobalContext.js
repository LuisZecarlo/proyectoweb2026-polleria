import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const GlobalContext = createContext();
const API_URL = 'http://localhost:4000';

export const useGlobal = () => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error('useGlobal debe ser usado dentro de un GlobalProvider');
  }
  return context;
};

export const GlobalProvider = ({ children }) => {
  const [usuariosRegistrados, setUsuariosRegistrados] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [historialPedidos, setHistorialPedidos] = useState([]);
  const [menu, setMenu] = useState([]);
  const [usuarioActual, setUsuarioActual] = useState(() => {
    const saved = localStorage.getItem('sesion_activa_deli');
    return saved ? JSON.parse(saved) : null;
  });
  const [carrito, setCarrito] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [tema, setTema] = useState(() => {
    const saved = localStorage.getItem('tema_deli');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', tema);
    localStorage.setItem('tema_deli', tema);
  }, [tema]);

  const toggleTema = () => {
    setTema(prev => prev === 'light' ? 'dark' : 'light');
  };

  const cargarDatos = useCallback(async () => {
    try {
      const [resUsers, resClientes, resReservas, resPedidos, resMenu] = await Promise.all([
        fetch(`${API_URL}/usuarios`),
        fetch(`${API_URL}/clientes`),
        fetch(`${API_URL}/reservas`),
        fetch(`${API_URL}/pedidos`),
        fetch(`${API_URL}/menu`)
      ]);
      
      const [users, clis, rsvas, peds, mnu] = await Promise.all([
        resUsers.json(),
        resClientes.json(),
        resReservas.json(),
        resPedidos.json(),
        resMenu.json()
      ]);

      setUsuariosRegistrados(users);
      setClientes(clis);
      setReservas(rsvas);
      setHistorialPedidos(peds);
      setMenu(mnu);
    } catch (error) {
      console.error("Error cargando datos del servidor:", error);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

  useEffect(() => {
    if (usuarioActual) localStorage.setItem('sesion_activa_deli', JSON.stringify(usuarioActual));
    else localStorage.removeItem('sesion_activa_deli');
  }, [usuarioActual]);

  // --- GESTIÓN DE MENÚ ---
  const agregarPlato = async (nuevoPlato) => {
    try {
      const res = await fetch(`${API_URL}/menu`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoPlato)
      });
      const guardado = await res.json();
      setMenu([...menu, guardado]);
      return guardado;
    } catch (error) {
      console.error("Error agregando plato:", error);
    }
  };

  const editarPlato = async (id, datosEditados) => {
    try {
      const res = await fetch(`${API_URL}/menu/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datosEditados)
      });
      const actualizado = await res.json();
      setMenu(menu.map(p => p.id === id ? actualizado : p));
      return actualizado;
    } catch (error) {
      console.error("Error editando plato:", error);
    }
  };

  const eliminarPlato = async (id) => {
    try {
      await fetch(`${API_URL}/menu/${id}`, { method: 'DELETE' });
      setMenu(menu.filter(p => p.id !== id));
    } catch (error) {
      console.error("Error eliminando plato:", error);
    }
  };

  const registrarUsuario = async (datos) => {
    const endpoint = datos.rol === 'cliente' ? 'clientes' : 'usuarios';
    try {
      const res = await fetch(`${API_URL}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
      });
      const nuevo = await res.json();
      if (datos.rol === 'cliente') setClientes(prev => [...prev, nuevo]);
      else setUsuariosRegistrados(prev => [...prev, nuevo]);
      
      // Auto-login solo si el registro fue desde la página de registro (no desde admin)
      if (!datos.creadoPorAdmin) setUsuarioActual(nuevo);
      return nuevo;
    } catch (error) {
      console.error("Error registrando usuario:", error);
    }
  };

  const editarUsuario = async (id, datosEditados) => {
    try {
      const res = await fetch(`${API_URL}/usuarios/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datosEditados)
      });
      const actualizado = await res.json();
      setUsuariosRegistrados(usuariosRegistrados.map(u => u.id === id ? actualizado : u));
      return actualizado;
    } catch (error) {
      console.error("Error editando usuario:", error);
    }
  };

  const eliminarUsuario = async (id) => {
    try {
      await fetch(`${API_URL}/usuarios/${id}`, { method: 'DELETE' });
      setUsuariosRegistrados(usuariosRegistrados.filter(u => u.id !== id));
    } catch (error) {
      console.error("Error eliminando usuario:", error);
    }
  };

  const agregarReserva = async (nueva) => {
    try {
      const res = await fetch(`${API_URL}/reservas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...nueva, estado: 'Confirmada', usuarioEmail: usuarioActual?.email })
      });
      const guardada = await res.json();
      setReservas(prev => [...prev, guardada]);
    } catch (error) {
      console.error("Error guardando reserva:", error);
    }
  };
  
  const finalizarPedido = async (datosEnvio) => {
    const nuevoPedido = { 
      ...datosEnvio, 
      productos: carrito, 
      total: carrito.reduce((sum, p) => sum + p.precio, 0), 
      fecha: new Date().toLocaleDateString(), 
      estado: 'Pendiente', 
      usuarioEmail: usuarioActual?.email || 'Invitado' 
    };
    try {
      const res = await fetch(`${API_URL}/pedidos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoPedido)
      });
      const guardado = await res.json();
      setHistorialPedidos(prev => [...prev, guardado]);
      setCarrito([]);
    } catch (error) {
      console.error("Error guardando pedido:", error);
    }
  };

  const manejarLogin = (email, password) => {
    // Buscar en ambas listas
    const todos = [...usuariosRegistrados, ...clientes];
    const u = todos.find(x => x.email.toLowerCase() === email.trim().toLowerCase() && x.password === password);
    if (u) { 
      setUsuarioActual(u); 
      return { success: true, user: u }; 
    }
    return { success: false, message: "Datos incorrectos." };
  };

  const logout = () => {
    setUsuarioActual(null);
  };

  const agregarAlCarrito = (producto) => setCarrito([...carrito, producto]);
  const eliminarDelCarrito = (indice) => setCarrito(carrito.filter((_, idx) => idx !== indice));

  const cancelarReserva = async (id) => {
    try {
      await fetch(`${API_URL}/reservas/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado: 'Cancelada' })
      });
      setReservas(reservas.map(r => r.id === id ? { ...r, estado: 'Cancelada' } : r));
    } catch (error) {
      console.error("Error cancelando reserva:", error);
    }
  };

  const actualizarPedido = async (id, estado) => {
    try {
      await fetch(`${API_URL}/pedidos/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estado })
      });
      setHistorialPedidos(historialPedidos.map(p => p.id === id ? { ...p, estado } : p));
    } catch (error) {
      console.error("Error actualizando pedido:", error);
    }
  };

  const importarDatos = async (d) => {
    if (d.usuarios) setUsuariosRegistrados(d.usuarios);
    if (d.clientes) setClientes(d.clientes);
    if (d.reservas) setReservas(d.reservas);
    alert("Datos cargados correctamente.");
  };

  const value = {
    usuariosRegistrados,
    clientes,
    reservas,
    historialPedidos,
    menu,
    usuarioActual,
    carrito,
    cargando,
    registrarUsuario,
    editarUsuario,
    eliminarUsuario,
    agregarPlato,
    editarPlato,
    eliminarPlato,
    agregarReserva,
    finalizarPedido,
    manejarLogin,
    logout,
    agregarAlCarrito,
    eliminarDelCarrito,
    importarDatos,
    cancelarReserva,
    actualizarPedido,
    tema,
    toggleTema
  };

  return <GlobalContext.Provider value={value}>{children}</GlobalContext.Provider>;
};
