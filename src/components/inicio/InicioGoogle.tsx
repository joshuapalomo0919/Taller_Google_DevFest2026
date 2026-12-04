import { evento, portada } from '../../data/evento';
import './InicioGoogle.css';

function Icono({ nombre }: { nombre: 'fecha' | 'hora' | 'lugar' | 'organiza' }) {
  const paths = {
    fecha: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    hora: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    lugar: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    organiza: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 4.6v1" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="inicio-google__icono"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {paths[nombre]}
    </svg>
  );
}

function InicioGoogle() {
  return (
    <section
      aria-labelledby="inicio-titulo"
      className="inicio-google"
      id="inicio"
    >
      <div aria-hidden="true" className="inicio-google__halo" />
      <div className="inicio-google__contenido">
        <p className="inicio-google__organizador">{evento.organiza}</p>
        <h1 className="inicio-google__titulo" id="inicio-titulo">
          {portada.titular}
        </h1>
        <p className="inicio-google__bajada">{portada.bajada}</p>

        <dl aria-label="Información del evento" className="inicio-google__datos">
          <div className="inicio-google__dato">
            <dt>
              <Icono nombre="fecha" />
              Fecha
            </dt>
            <dd>{evento.fecha}</dd>
          </div>
          <div className="inicio-google__dato">
            <dt>
              <Icono nombre="hora" />
              Horario
            </dt>
            <dd>{evento.horario}</dd>
          </div>
          <div className="inicio-google__dato">
            <dt>
              <Icono nombre="lugar" />
              Lugar
            </dt>
            <dd>
              {evento.lugar}, {evento.ciudad}
            </dd>
          </div>
          <div className="inicio-google__dato">
            <dt>
              <Icono nombre="organiza" />
              Organiza
            </dt>
            <dd>{evento.organiza}</dd>
          </div>
        </dl>

        <div className="inicio-google__acciones">
          <a
            className="inicio-google__boton inicio-google__boton--principal"
            href={`#${portada.cta.destino}`}
          >
            {portada.cta.etiqueta}
          </a>
          <a
            className="inicio-google__boton inicio-google__boton--secundario"
            href={`#${portada.ctaSecundario.destino}`}
          >
            {portada.ctaSecundario.etiqueta}
          </a>
        </div>
      </div>
    </section>
  );
}

export default InicioGoogle;