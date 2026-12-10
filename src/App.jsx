import { useEffect, useMemo, useState } from "react";
import fallbackUniversities from "./data/universities.json";

const API_URL = "/api/search?country=Peru";

function App() {
  const [universities, setUniversities] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUniversities = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`La API respondió con estado ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("La API devolvió datos con formato inválido");
        }

        setUniversities(data);
      } catch (requestError) {
        // Si la API falla, el respaldo permite que la demostración siga funcionando.
        setUniversities(fallbackUniversities);
        setError(
          `No se pudo consultar la API (${requestError.message}). Se está mostrando el respaldo local.`,
        );
      } finally {
        setLoading(false);
      }
    };

    loadUniversities();
  }, []);

  const filteredUniversities = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return universities;
    }

    return universities.filter((university) => {
      const name = university.name?.toLowerCase() ?? "";
      const domains = university.domains?.join(" ").toLowerCase() ?? "";
      const province = university["state-province"]?.toLowerCase() ?? "";

      return (
        name.includes(normalizedSearch) ||
        domains.includes(normalizedSearch) ||
        province.includes(normalizedSearch)
      );
    });
  }, [universities, search]);

  return (
    <main className="page">
      <section className="card">
        <header className="hero">
          <p className="eyebrow">Proyecto integrador</p>
          <h1>Universidades del Perú</h1>
          <p>
            Busca por nombre, dominio o provincia sobre los datos cargados.
          </p>
        </header>

        <label className="search-label" htmlFor="search">
          Buscar universidad
        </label>
        <input
          id="search"
          className="search-input"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Ejemplo: San Marcos"
          disabled={loading}
        />

        {loading && <p className="status">Cargando...</p>}

        {!loading && error && (
          <p className="status error" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && (
          <p className="status success" aria-live="polite">
            Datos cargados desde la API.
          </p>
        )}

        {!loading && filteredUniversities.length === 0 && (
          <p className="status">No se encontraron universidades.</p>
        )}

        {!loading && filteredUniversities.length > 0 && (
          <p className="result-count" aria-live="polite">
            {filteredUniversities.length} resultado
            {filteredUniversities.length === 1 ? "" : "s"}
          </p>
        )}

        <ul className="university-list">
          {filteredUniversities.map((university) => {
            const domain = university.domains?.[0] ?? "Sin dominio";
            const website = university.web_pages?.[0];

            return (
              <li className="university-card" key={domain || university.name}>
                <h2>{university.name}</h2>
                <p>
                  <strong>País:</strong> {university.country}
                </p>
                <p>
                  <strong>Código:</strong> {university.alpha_two_code}
                </p>
                <p>
                  <strong>Provincia/estado:</strong>{" "}
                  {university["state-province"] ?? "No disponible"}
                </p>
                <p>
                  <strong>Dominio:</strong> {domain}
                </p>
                {website && (
                  <a href={website} target="_blank" rel="noreferrer">
                    Visitar sitio web
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}

export default App;
