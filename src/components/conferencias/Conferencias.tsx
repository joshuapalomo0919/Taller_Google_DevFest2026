import { useEffect, useState } from 'react';
import { conferencias } from '../../data/conferencias';
import Carrusel from './Carrusel';
import './Conferencias.css';

function IndiceConferencias() {
  const [conferenciaActiva, setConferenciaActiva] = useState(1);

  useEffect(() => {
    const elementos = conferencias
      .map((conferencia) => document.getElementById(conferencia.id))
      .filter((elemento): elemento is HTMLElement => elemento !== null);
    if (elementos.length === 0 || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entradas) => {
        const visible = entradas
          .filter((entrada) => entrada.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const orden = conferencias.find(
            (conferencia) => conferencia.id === visible.target.id,
          )?.orden;
          if (orden) setConferenciaActiva(orden);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );
    elementos.forEach((elemento) => observer.observe(elemento));
    return () => observer.disconnect();
  }, []);

  const saltarA = (id: string) => {
    const destino = document.getElementById(id);
    if (!destino) {
      console.warn(`No se encontró la conferencia "${id}".`);
      return;
    }

    const altoNavbar = document.querySelector('.navbar')?.getBoundingClientRect().height ?? 0;
    const altoIndice =
      document.querySelector('.conferencias__indice')?.getBoundingClientRect().height ?? 0;
    const espacio = 20;
    const posicion = window.scrollY + destino.getBoundingClientRect().top;

    window.scrollTo({
      top: Math.max(0, posicion - altoNavbar - altoIndice - espacio),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  };

  return (
    <nav aria-label="Índice de conferencias" className="conferencias__indice">
      {conferencias.map((conferencia) => (
        <button
          aria-current={conferenciaActiva === conferencia.orden ? 'step' : undefined}
          className={`conferencias__pildora conferencia--${conferencia.color}${conferenciaActiva === conferencia.orden ? ' conferencias__pildora--activa' : ''}`}
          key={conferencia.id}
          onClick={() => saltarA(conferencia.id)}
          type="button"
        >
          {conferencia.orden}
        </button>
      ))}
    </nav>
  );
}

function Conferencias() {
  return (
    <section aria-labelledby="conferencias-titulo" className="conferencias" id="conferencias">
      <div className="app__contenedor">
        <header className="conferencias__encabezado">
          <div className="conferencias__intro">
            <p className="conferencias__sobrelinea">Lo que aprendimos</p>
            <h2 id="conferencias-titulo">Cuatro sesiones, cuatro perspectivas</h2>
            <p>
              Ideas prácticas sobre automatización, agentes, creatividad 3D y evaluación
              responsable de inteligencia artificial.
            </p>
          </div>
          <img
            alt="Logotipo de DevFest Bogotá y Google Developer Groups"
            className="conferencias__marca-evento"
            height="586"
            src="/images/devfest-bogota.png"
            width="586"
          />
        </header>

        <IndiceConferencias />

        <div className="conferencias__lista">
          {conferencias.map((conferencia) => (
            <article
              aria-labelledby={`${conferencia.id}-titulo`}
              className={`conferencia conferencia--${conferencia.color}`}
              id={conferencia.id}
              key={conferencia.id}
            >
              <div className="conferencia__imagen">
                <Carrusel
                  imagenes={conferencia.imagenes}
                  titulo={`Imágenes: ${conferencia.titulo}`}
                />
              </div>
              <div className="conferencia__contenido">
                <div className="conferencia__meta">
                  <span className="conferencia__numero">{conferencia.orden}</span>
                  <span className="conferencia__tipo">{conferencia.tipo}</span>
                </div>
                <h3 id={`${conferencia.id}-titulo`}>{conferencia.titulo}</h3>
                <dl className="conferencia__ficha">
                  <div>
                    <dt>Horario</dt>
                    <dd>{conferencia.horario} · {conferencia.duracion}</dd>
                  </div>
                  <div>
                    <dt>Lugar</dt>
                    <dd>{conferencia.sala}</dd>
                  </div>
                  <div>
                    <dt>Conferencistas</dt>
                    <dd>
                      {conferencia.conferencistas.map((persona) => (
                        <span className="conferencia__persona" key={persona.nombre}>
                          <strong>{persona.nombre}</strong> · {persona.rol}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
                <p className="conferencia__resumen">{conferencia.resumen}</p>
                <details className="conferencia__detalles">
                  <summary>Explorar ideas y puntos clave</summary>
                  <div className="conferencia__detalle-contenido">
                    <h4>Idea central</h4>
                    <p>{conferencia.ideaCentral}</p>
                    <h4>Puntos clave</h4>
                    <ul>
                      {conferencia.puntosClave.map((punto) => (
                        <li key={punto}>{punto}</li>
                      ))}
                    </ul>
                  </div>
                </details>
                <div className="conferencia__herramientas" aria-label="Herramientas y conceptos">
                  {conferencia.herramientas.map((herramienta) => (
                    <span className="conferencia__chip" key={herramienta}>
                      {herramienta}
                    </span>
                  ))}
                </div>
                <aside className="conferencia__aprendizaje">
                  <h4>Para llevarnos</h4>
                  <p>{conferencia.paraLlevar}</p>
                </aside>
                {conferencia.recurso.url ? (
                  <a
                    className="conferencia__recurso"
                    href={conferencia.recurso.url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {conferencia.recurso.etiqueta}
                  </a>
                ) : (
                  <button
                    aria-disabled="true"
                    className="conferencia__recurso conferencia__recurso--pendiente"
                    disabled
                    type="button"
                  >
                    {conferencia.recurso.etiqueta} · Próximamente
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Conferencias;
