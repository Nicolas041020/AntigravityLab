import { useState } from 'react'
import Scanner from './components/Scanner'
import ProductDetails from './components/ProductDetails'
import { fetchProduct } from './utils/api'

function App() {
  const [scanResult, setScanResult] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleScanSuccess = async (decodedText) => {
    // Prevent multiple calls
    if (loading || scanResult) return;

    // Stop scanning UI properly
    setIsScanning(false);
    setLoading(true);
    setError(null);

    try {
      // Small delay to ensure scanner unmounts cleanly
      await new Promise(r => setTimeout(r, 100));

      const productData = await fetchProduct(decodedText);
      if (productData.found) {
        setScanResult(productData);
      } else {
        setError('Producto no encontrado');
      }
    } catch (err) {
      console.error(err);
      setError('Error al conectar con la base de datos');
    } finally {
      setLoading(false);
    }
  };

  const resetScan = () => {
    setScanResult(null);
    setError(null);
    setIsScanning(true);
  };

  return (
    <div className="container">
      <header style={{ textAlign: 'center', marginBottom: isScanning ? '1rem' : '2rem', transition: 'all 0.3s' }}>
        <h1>Food Scan</h1>
        <p>Descubre lo que comes al instante</p>
      </header>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>

        {!isScanning && !scanResult && !loading && (
          <div className="glass fade-in" style={{ padding: '3rem 2rem', textAlign: 'center', width: '100%' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🥗</div>
            <h2 style={{ marginBottom: '1rem' }}>Bienvenido</h2>
            <p style={{ marginBottom: '2rem' }}>Escanea códigos de barras para ver el NutriScore e ingredientes.</p>
            <button
              onClick={() => setIsScanning(true)}
              style={{ fontSize: '1.2rem', padding: '0.8rem 2rem' }}
            >
              Escanear Producto
            </button>
          </div>
        )}

        {isScanning && !scanResult && (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Scanner onScanSuccess={handleScanSuccess} />
            <button
              onClick={() => setIsScanning(false)}
              style={{ marginTop: '2rem', background: 'transparent', border: '1px solid #334155' }}
            >
              Cancelar
            </button>
          </div>
        )}

        {loading && (
          <div className="glass" style={{ padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }} className="fade-in">🔍</div>
            <p>Buscando información...</p>
          </div>
        )}

        {error && (
          <div className="glass" style={{ padding: '2rem', textAlign: 'center', borderColor: 'var(--color-error)' }}>
            <h3 style={{ color: 'var(--color-error)' }}>Error</h3>
            <p>{error}</p>
            <button onClick={resetScan} style={{ marginTop: '1rem' }}>Intentar de nuevo</button>
          </div>
        )}

        {scanResult && (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <ProductDetails product={scanResult} />
            <button
              onClick={resetScan}
              style={{ marginTop: '2rem', width: '100%', maxWidth: '300px' }}
            >
              Escanear otro producto
            </button>
          </div>
        )}

      </main>

      <footer style={{ marginTop: '3rem', textAlign: 'center', opacity: 0.5, fontSize: '0.8rem' }}>
        <p>Powered by Open Food Facts</p>
      </footer>
    </div>
  )
}

export default App
