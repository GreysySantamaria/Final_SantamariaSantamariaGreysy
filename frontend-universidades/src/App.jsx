import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [universidades, setUniversidades] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function cargarDatos() {
      try {
        setCargando(true);
        const respuesta = await fetch('/api/search?country=Peru');
        if (!respuesta.ok) throw new Error('Error al conectar con la API');
        const datos = await respuesta.json();
        setUniversidades(datos);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    }
    cargarDatos();
  }, []);

  const filtradas = universidades.filter((uni) =>
    uni.name.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="pagina">
      <main className="contenido">
        
        <section className="presentacion">
          <p className="eyebrow">DIRECTORIO NACIONAL</p>
          <h1>Encuentra tu Universidad</h1>
          <p className="subtitulo">
            Explora las universidades del Perú. Busca por nombre en tiempo real y visita sus sitios oficiales.
          </p>
        </section>

        <section className="herramientas">
          <label className="campo">
            <span>Buscar por nombre</span>
            <input
              type="search"
              placeholder="Ejemplo: Católica, Nacional, Lima..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </label>
          <div className="contador-resultados">
            <span>{filtradas.length} resultados</span>
          </div>
        </section>

        <section className="resultados">
          {cargando ? (
            <p className="mensaje">Cargando datos desde la API...</p>
          ) : error ? (
            <div className="mensaje error" role="alert">{error}</div>
          ) : filtradas.length === 0 ? (
            <p className="mensaje">No se encontraron universidades.</p>
          ) : (
            <div className="galeria">
              {filtradas.map((uni) => (
                <article key={uni.name} className="tarjeta">
                  <div className="tarjeta-contenido">
                    <span className="etiqueta">UNIVERSIDAD</span>
                    <h3>{uni.name}</h3>
                  </div>
                  <div className="tarjeta-footer">
                    <a href={uni.web_pages[0]} target="_blank" rel="noreferrer" className="boton-visitar">
                      Visitar sitio web
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;