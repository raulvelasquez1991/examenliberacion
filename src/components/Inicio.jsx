import { useMemo } from 'react';

function Inicio({ autos }) {

  const resumen = useMemo(() => {
    const total = autos.length;
    const obtenidos = autos.filter(a => a.obtenido).length;
    const faltantes = total - obtenidos;
    const categorias = new Set(autos.map(a => a.categoria)).size;
    return { total, obtenidos, faltantes, categorias };
  }, [autos]);

  return (
    <div>

      <div
        className="text-white text-center py-5"
        style={{ backgroundColor: '#ff9900' }}
      >
        <h1 style={{ fontWeight: 800, fontSize: '2.8rem' }}>
          <i className="fa-solid fa-car me-3"></i>
          Hot Wheels Hub
        </h1>
        <p className="lead mb-0">
          La plataforma definitiva para coleccionistas de élite
        </p>
      </div>

      <div className="container py-5">
        <h2 className="mb-4" style={{ color: '#191c1d' }}>
          Resumen de la Colección
        </h2>

        <div className="row g-4">

          <div className="col-12 col-md-6 col-lg-3">
            <div className="card text-center p-4 h-100 shadow-sm">
              <i className="fa-solid fa-list fa-2x mb-3" style={{ color: '#ff9900' }}></i>
              <h2 className="fw-bold">{resumen.total}</h2>
              <p className="text-muted mb-0">Total Vehículos</p>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-3">
            <div className="card text-center p-4 h-100 shadow-sm">
              <i className="fa-solid fa-circle-check fa-2x mb-3 text-success"></i>
              <h2 className="fw-bold text-success">{resumen.obtenidos}</h2>
              <p className="text-muted mb-0">Obtenidos</p>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-3">
            <div className="card text-center p-4 h-100 shadow-sm">
              <i className="fa-solid fa-circle-xmark fa-2x mb-3 text-danger"></i>
              <h2 className="fw-bold text-danger">{resumen.faltantes}</h2>
              <p className="text-muted mb-0">Faltantes</p>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-3">
            <div className="card text-center p-4 h-100 shadow-sm">
              <i className="fa-solid fa-tags fa-2x mb-3" style={{ color: '#005cba' }}></i>
              <h2 className="fw-bold" style={{ color: '#005cba' }}>{resumen.categorias}</h2>
              <p className="text-muted mb-0">Categorías</p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Inicio;
