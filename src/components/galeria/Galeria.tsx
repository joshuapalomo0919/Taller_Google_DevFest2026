import { useEffect, useRef, useState } from 'react';
import { galeria } from '../../data/evento';
import './Galeria.css';

function Galeria() {
  const [errores, setErrores] = useState<Set<string>>(() => new Set());
  const [fotoActiva, setFotoActiva] = useState<string | null>(null);
  const visor = useRef<HTMLDialogElement>(null);
  const fotoSeleccionada = galeria.find((foto) => foto.src === fotoActiva);
  const indiceSeleccionado = galeria.findIndex((foto) => foto.src === fotoActiva);

  useEffect(() => {
    const dialogo = visor.current;
    if (!dialogo) return;
    if (fotoActiva && !dialogo.open) dialogo.showModal();
    if (!fotoActiva && dialogo.open) dialogo.close();
  }, [fotoActiva]);

  useEffect(() => {
    if (!fotoActiva) return undefined;
    const escucharTeclas = (evento: KeyboardEvent) => {
      if (evento.key !== 'ArrowLeft' && evento.key !== 'ArrowRight') return;
      evento.preventDefault();
      const direccion = evento.key === 'ArrowRight' ? 1 : -1;
      let siguiente = indiceSeleccionado;
      for (let paso = 0; paso < galeria.length; paso += 1) {
        siguiente = (siguiente + direccion + galeria.length) % galeria.length;
        if (!errores.has(galeria[siguiente].src)) {
          setFotoActiva(galeria[siguiente].src);
          return;
        }
      }
    };
    window.addEventListener('keydown', escucharTeclas);
    return () => window.removeEventListener('keydown', escucharTeclas);
  }, [fotoActiva, indiceSeleccionado, errores]);

  const cambiarFoto = (direccion: number) => {
    let siguiente = indiceSeleccionado;
    for (let paso = 0; paso < galeria.length; paso += 1) {
      siguiente = (siguiente + direccion + galeria.length) % galeria.length;
      if (!errores.has(galeria[siguiente].src)) {
        setFotoActiva(galeria[siguiente].src);
        return;
      }
    }
  };

  return (
    <section aria-labelledby="galeria-titulo" className="galeria" id="galeria">
      <div className="app__contenedor">
        <header className="galeria__encabezado">
          <p className="galeria__sobrelinea">Momentos del evento</p>
          <h2 id="galeria-titulo">La experiencia en imágenes</h2>
          <p>Un espacio para guardar y volver a recorrer los recuerdos del DevFest.</p>
        </header>

        <div className="galeria__cuadricula">
          {galeria.map((foto, indice) =>
            errores.has(foto.src) ? (
              <div className="galeria__pendiente" key={foto.src}>
                <button
                  aria-label={`Abrir visor para ${foto.nombreArchivo}`}
                  className="galeria__pendiente-boton"
                  onClick={() => setFotoActiva(foto.src)}
                  type="button"
                >
                  <span>Foto pendiente</span>
                  <strong>{foto.nombreArchivo}</strong>
                </button>
              </div>
            ) : (
              <button
                aria-label={`Ampliar foto ${indice + 1}`}
                className="galeria__tarjeta"
                key={foto.src}
                onClick={() => setFotoActiva(foto.src)}
                type="button"
              >
                <img
                  alt={foto.alt}
                  loading="lazy"
                  onError={() =>
                    setErrores((anteriores) => new Set(anteriores).add(foto.src))
                  }
                  src={foto.src}
                />
              </button>
            ),
          )}
        </div>
      </div>

      <dialog
        aria-label="Visor de fotografías"
        className="galeria__visor"
        onClick={(evento) => {
          if (evento.target === visor.current) setFotoActiva(null);
        }}
        onClose={() => setFotoActiva(null)}
        onKeyDown={(evento) => {
          if (evento.key === 'Escape') setFotoActiva(null);
        }}
        ref={visor}
      >
        {fotoSeleccionada && (
          <div className="galeria__visor-contenido">
            <button
              aria-label="Cerrar visor"
              className="galeria__cerrar"
              onClick={() => setFotoActiva(null)}
              type="button"
            >
              ×
            </button>
            <button
              aria-label="Foto anterior"
              className="galeria__navegacion galeria__navegacion--anterior"
              onClick={() => cambiarFoto(-1)}
              type="button"
            >
              ‹
            </button>
            {errores.has(fotoSeleccionada.src) ? (
              <div
                aria-label={`Foto pendiente: ${fotoSeleccionada.nombreArchivo}`}
                className="galeria__visor-pendiente"
                role="img"
              >
                <span>Foto pendiente</span>
                <strong>{fotoSeleccionada.nombreArchivo}</strong>
              </div>
            ) : (
              <img
                alt={fotoSeleccionada.alt}
                className="galeria__visor-imagen"
                src={fotoSeleccionada.src}
              />
            )}
            <button
              aria-label="Foto siguiente"
              className="galeria__navegacion galeria__navegacion--siguiente"
              onClick={() => cambiarFoto(1)}
              type="button"
            >
              ›
            </button>
            <p aria-live="polite">
              {indiceSeleccionado + 1} de {galeria.length}
            </p>
          </div>
        )}
      </dialog>
    </section>
  );
}

export default Galeria;
