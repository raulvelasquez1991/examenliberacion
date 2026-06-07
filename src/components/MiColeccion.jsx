import { useState } from 'react';

const CATEGORIAS = ['Deportivos', 'Muscle Cars', 'Clásicos', 'Todoterreno', 'Competición'];

function MiColeccion({ autos, onMarcarObtenido, onMarcarFavorito, onAgregarAuto }) {
  const [busqueda, setBusqueda] = useState('');
  const [filtro, setFiltro] = useState('Todos');

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [nombre, setNombre] = useState('');
  const [categoria, setCategoria] = useState('Deportivos');
  const [anio, setAnio] = useState('');
  const [imagen, setImagen] = useState('');

  function seleccionarImagen(e) {
    const archivo = e.target.files[0];
    if (!archivo) return;
    const lector = new FileReader();
    lector.onload = (evento) => {
      setImagen(evento.target.result);
    };
    lector.readAsDataURL(archivo);
  }

  function guardarNuevoAuto(e) {
    e.preventDefault();
    if (!nombre.trim()) return;
    onAgregarAuto({
      nombre: nombre.trim(),
      categoria,
      anio: parseInt(anio) || new Date().getFullYear(),
      imagen: imagen || '/images/car-1.jpg',
    });
    setNombre('');
    setCategoria('Deportivos');
    setAnio('');
    setImagen('');
    setMostrarFormulario(false);
  }

  const autosFiltrados = autos
    .filter(a => a.nombre.toLowerCase().includes(busqueda.toLowerCase()))
    .filter(a => {
      if (filtro === 'Obtenidos') return a.obtenido === true;
      if (filtro === 'Faltantes') return a.obtenido === false;
      if (filtro === 'Favoritos') return a.favorito === true;
      return true;
    });

  return (
    <div className="container py-4">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Mi Colección</h2>
        <button
          className="btn"
          style={{ backgroundColor: '#ff9900', color: 'white', border: 'none' }}
          onClick={() => setMostrarFormulario(!mostrarFormulario)}
        >
          <i className={`fa-solid ${mostrarFormulario ? 'fa-xmark' : 'fa-plus'} me-2`}></i>
          {mostrarFormulario ? 'Cancelar' : 'Agregar Hot Wheel'}
        </button>
      </div>

      {mostrarFormulario && (
        <div className="card shadow-sm mb-4 p-4">
          <h5 className="mb-3">
            <i className="fa-solid fa-car me-2" style={{ color: '#ff9900' }}></i>
            Nuevo vehículo
          </h5>
          <form onSubmit={guardarNuevoAuto}>
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label className="form-label fw-semibold">Nombre *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ej: Ferrari 488"
                  value={nombre}
                  onChange={e => setNombre(e.target.value)}
                  required
                />
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label fw-semibold">Categoría</label>
                <select
                  className="form-select"
                  value={categoria}
                  onChange={e => setCategoria(e.target.value)}
                >
                  {CATEGORIAS.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label fw-semibold">Año</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Ej: 2024"
                  value={anio}
                  onChange={e => setAnio(e.target.value)}
                  min="1960"
                  max="2030"
                />
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label fw-semibold">
                  Imagen <small className="text-muted">(opcional)</small>
                </label>
                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={seleccionarImagen}
                />
                {imagen && (
                  <img
                    src={imagen}
                    alt="Vista previa"
                    className="mt-2 rounded"
                    style={{ height: '80px', objectFit: 'cover', width: '100%' }}
                  />
                )}
              </div>
              <div className="col-12">
                <button
                  type="submit"
                  className="btn"
                  style={{ backgroundColor: '#005cba', color: 'white', border: 'none' }}
                >
                  <i className="fa-solid fa-floppy-disk me-2"></i>
                  Guardar
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar por nombre..."
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
        />
      </div>

      <div className="btn-group mb-4 flex-wrap">
        {['Todos', 'Obtenidos', 'Faltantes', 'Favoritos'].map(f => (
          <button
            key={f}
            className="btn"
            style={
              filtro === f
                ? { backgroundColor: '#ff9900', color: 'white', borderColor: '#ff9900' }
                : { backgroundColor: 'white', color: '#333', borderColor: '#dee2e6' }
            }
            onClick={() => setFiltro(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="row g-4">
        {autosFiltrados.map(a => (
          <div key={a.id} className="col-12 col-md-6 col-lg-4">
            <div
              className="card h-100 shadow-sm"
              style={{ opacity: a.obtenido ? 1 : 0.6 }}
            >
              <img
                src={a.imagen}
                className="card-img-top"
                alt={a.nombre}
                style={{ height: '180px', objectFit: 'cover' }}
              />

              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <h5 className="card-title mb-0">{a.nombre}</h5>
                  <button
                    className="btn btn-sm p-0 border-0 bg-transparent"
                    onClick={() => onMarcarFavorito(a.id)}
                    title="Favorito"
                  >
                    <i
                      className={`fa-lg ${a.favorito ? 'fa-solid fa-star' : 'fa-regular fa-star'}`}
                      style={{ color: '#ff9900' }}
                    ></i>
                  </button>
                </div>

                <p className="text-muted mb-2">
                  <small>
                    <i className="fa-solid fa-tag me-1"></i>{a.categoria}
                    &nbsp;·&nbsp;
                    <i className="fa-solid fa-calendar me-1"></i>{a.anio}
                  </small>
                </p>

                <span className={`badge ${a.obtenido ? 'bg-success' : 'bg-secondary'}`}>
                  {a.obtenido ? 'Obtenido' : 'Faltante'}
                </span>
              </div>

              <div className="card-footer bg-white">
                <button
                  className="btn btn-sm w-100"
                  style={
                    a.obtenido
                      ? { backgroundColor: '#f8f9fa', color: '#333', border: '1px solid #dee2e6' }
                      : { backgroundColor: '#ff9900', color: 'white', border: 'none' }
                  }
                  onClick={() => onMarcarObtenido(a.id)}
                >
                  {a.obtenido ? 'Marcar como Faltante' : 'Marcar como Obtenido'}
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>

      {autosFiltrados.length === 0 && (
        <div className="text-center text-muted mt-5">
          <i className="fa-solid fa-car-side fa-3x mb-3"></i>
          <p>No se encontraron vehículos.</p>
        </div>
      )}

    </div>
  );
}

export default MiColeccion;
