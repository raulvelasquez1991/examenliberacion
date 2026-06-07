function SplashScreen() {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center vh-100"
      style={{ backgroundColor: '#f8f9fa' }}
    >
      <h1 style={{ color: '#ff9900', fontWeight: 700, fontSize: '2.5rem' }}>
        <i className="fa-solid fa-car me-3"></i>
        Hot Wheels Hub
      </h1>
      <p className="text-muted mt-2">Cargando tu colección...</p>
      <div
        className="spinner-border mt-4"
        style={{ color: '#ff9900', width: '3rem', height: '3rem' }}
        role="status"
      >
        <span className="visually-hidden">Cargando...</span>
      </div>
    </div>
  );
}

export default SplashScreen;