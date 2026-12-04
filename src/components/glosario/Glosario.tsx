import { useMemo, useState } from 'react';
import { glosario } from '../../data/glosario';
import './Glosario.css';

const filtros = [
  { numero: 0, etiqueta: 'Todas' },
  { numero: 1, etiqueta: 'Conferencia 1' },
  { numero: 2, etiqueta: 'Conferencia 2' },
  { numero: 3, etiqueta: 'Conferencia 3' },
  { numero: 4, etiqueta: 'Conferencia 4' },
];

function normalizar(texto: string) {
  return texto.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function Glosario() {
  const [busqueda, setBusqueda] = useState('');
  const [filtro, setFiltro] = useState(0);
  const resultados = useMemo(() => {
    const consulta = normalizar(busqueda.trim());
    return glosario.filter((termino) => {
      const coincideTexto =
        !consulta ||
        normalizar(`${termino.termino} ${termino.definicion}`).includes(consulta);
      const coincideConferencia =
        filtro === 0 || termino.conferencias.includes(filtro);
      return coincideTexto && coincideConferencia;
    });
  }, [busqueda, filtro]);

  return (
    <section aria-labelledby="glosario-titulo" className="glosario" id="glosario">
      <div className="app__contenedor">
        <header className="glosario__encabezado">
          <p className="glosario__sobrelinea">Conceptos para recordar</p>
          <h2 id="glosario-titulo">Glosario de IA</h2>
          <p>Una guía rápida de términos que aparecieron en las cuatro sesiones.</p>
        </header>

        <label className="glosario__buscador">
          <span>Buscar un término</span>
          <input
            onChange={(evento) => setBusqueda(evento.target.value)}
            placeholder="Ej. agentes, contexto, evaluación…"
            type="search"
            value={busqueda}
          />
        </label>

        <div aria-label="Filtrar por conferencia" className="glosario__filtros">
          {filtros.map((opcion) => (
            <button
              aria-pressed={filtro === opcion.numero}
              className={`glosario__filtro${filtro === opcion.numero ? ' glosario__filtro--activo' : ''}`}
              key={opcion.numero}
              onClick={() => setFiltro(opcion.numero)}
              type="button"
            >
              {opcion.etiqueta}
            </button>
          ))}
        </div>

        <p aria-live="polite" className="glosario__contador">
          {resultados.length} {resultados.length === 1 ? 'término' : 'términos'}
        </p>

        {resultados.length > 0 ? (
          <div className="glosario__cuadricula">
            {resultados.map((termino) => (
              <article className="glosario__tarjeta" key={termino.termino}>
                <h3>{termino.termino}</h3>
                <p>{termino.definicion}</p>
                <div aria-label="Conferencias relacionadas" className="glosario__relaciones">
                  {termino.conferencias.map((numero) => (
                    <a
                      className={`glosario__conferencia glosario__conferencia--${numero}`}
                      href={`#conferencia-${numero}`}
                      key={numero}
                    >
                      Conferencia {numero}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="glosario__vacio">No encontramos términos con esos criterios.</p>
        )}
      </div>
    </section>
  );
}

export default Glosario;
