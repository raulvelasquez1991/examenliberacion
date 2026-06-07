import { useState } from 'react';

function Categorias({ autos }) {
  const categorias = [...new Set(autos.map(a => a.categoria))];

  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(categorias[0]);

  const autosDeCategoria = autos.filter(
    a => a.categoria === categoriaSeleccionada
  );

  const obtenidos = autosDeCategoria.filter(a => a.obtenido).length;
  const faltantes = autosDeCategoria.length - obtenidos;
  const porcentaje = autosDeCategoria.length > 0
    ? Math.round((obtenidos / autosDeCategoria.length) * 100)
    : 0;

  return (
    <div className="container py-4">

      <h2 className="mb-4">Categorías</h2>

      <div className="d-flex flex-wrap gap-2 mb-4">
        {categorias.map(cat => (
          <button
            key={cat}
            className="btn"
            style={
              categoriaSeleccionada === cat
                ? { backgroundColor: '#005cba', color: 'white', borderColor: '#005cba' }
                : { backgroundColor: '#f8f9fa', color: '#333', borderColor: '#dee2e6' }
            }
            onClick={() => setCategoriaSeleccionada(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h4 className="card-title" style={{ color: '#005cba' }}>
            <i className="fa-solid fa-folder-open me-2"></i>
            {categoriaSeleccionada}
          </h4>

          <div className="d-flex gap-3 mb-3 flex-wrap">
            <span className="badge bg-success fs-6 p-2">
              <i className="fa-solid fa-circle-check me-1"></i>
              Obtenidos: {obtenidos}
            </span>
            <span className="badge bg-secondary fs-6 p-2">
              <i className="fa-solid fa-circle-xmark me-1"></i>
              Faltantes: {faltantes}
            </span>
          </div>

          <p className="mb-1 fw-semibold">Progreso: {porcentaje}%</p>
          <div className="progress" style={{ height: '14px' }}>
            <div
              className="progress-bar"
              role="progressbar"
              style={{ width: `${porcentaje}%`, backgroundColor: '#ff9900' }}
            ></div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {autosDeCategoria.map(a => (
          <div key={a.id} className="col-12 col-md-6 col-lg-4">
            <div
              className="card h-100 shadow-sm"
              style={{ opacity: a.obtenido ? 1 : 0.6 }}
            >
              <img
                src={a.imagen}
                className="card-img-top"
                alt={a.nombre}
                style={{ height: '160px', objectFit: 'cover' }}
              />
              <div className="card-body">
                <h5 className="card-title">{a.nombre}</h5>
                <p className="text-muted">
                  <i className="fa-solid fa-calendar me-1"></i>{a.anio}
                </p>
                <span className={`badge ${a.obtenido ? 'bg-success' : 'bg-secondary'}`}>
                  {a.obtenido ? 'Obtenido' : 'Faltante'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Categorias;
