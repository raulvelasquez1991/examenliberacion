import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import listaInicial from './data/hotwheels';
import PantallaCarga from './components/SplashScreen';
import Navbar from './components/Navbar';
import Inicio from './components/Inicio';
import MiColeccion from './components/MiColeccion';
import Categorias from './components/Categorias';

function App() {
  const [mostrarApp, setMostrarApp] = useState(false);
  const [autos, setAutos] = useState(() => {
    const guardado = localStorage.getItem('hotwheels');
    if (guardado) {
      const datos = JSON.parse(guardado);
      const tieneURLExterna = datos.some(a => a.imagen && a.imagen.startsWith('http'));
      if (tieneURLExterna) {
        localStorage.removeItem('hotwheels');
        return listaInicial;
      }
      return datos;
    }
    return listaInicial;
  });

  useEffect(() => {
    const temporizador = setTimeout(() => {
      setMostrarApp(true);
    }, 1500);
    return () => clearTimeout(temporizador);
  }, []);

  useEffect(() => {
    localStorage.setItem('hotwheels', JSON.stringify(autos));
  }, [autos]);

  function marcarObtenido(id) {
    setAutos(
      autos.map(a => a.id === id ? { ...a, obtenido: !a.obtenido } : a)
    );
  }

  function marcarFavorito(id) {
    setAutos(
      autos.map(a => a.id === id ? { ...a, favorito: !a.favorito } : a)
    );
  }

  function agregarAuto(nuevoAuto) {
    const siguienteId = autos.length > 0 ? Math.max(...autos.map(a => a.id)) + 1 : 1;
    setAutos([...autos, { ...nuevoAuto, id: siguienteId, obtenido: false, favorito: false }]);
  }

  if (!mostrarApp) {
    return <PantallaCarga />;
  }

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={<Inicio autos={autos} />}
        />
        <Route
          path="/coleccion"
          element={
            <MiColeccion
              autos={autos}
              onMarcarObtenido={marcarObtenido}
              onMarcarFavorito={marcarFavorito}
              onAgregarAuto={agregarAuto}
            />
          }
        />
        <Route
          path="/categorias"
          element={<Categorias autos={autos} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
