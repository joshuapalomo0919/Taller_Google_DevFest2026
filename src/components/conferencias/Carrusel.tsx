import { useEffect, useRef, useState, type PointerEvent } from 'react';
import type { Imagen } from '../../data/conferencias';
import './Carrusel.css';

interface CarruselProps {
  imagenes: Imagen[];
  intervalo?: number;
  titulo: string;
}

function Carrusel({ imagenes, intervalo = 5000, titulo }: CarruselProps) {
  const [indice, setIndice] = useState(0);
  const [errores, setErrores] = useState<Set<string>>(() => new Set());
  const [hover, setHover] = useState(false);
  const [foco, setFoco] = useState(false);
  const [toque, setToque] = useState(false);
  const [visible, setVisible] = useState(true);
  const [pestanaVisible, setPestanaVisible] = useState(true);
  const [movimientoReducido, setMovimientoReducido] = useState(false);
  const contenedor = useRef<HTMLDivElement>(null);
  const inicioDeslizamiento = useRef<number | null>(null);

  useEffect(() => {
    const consulta = window.matchMedia('(prefers-reduced-motion: reduce)');
    const actualizar = () => setMovimientoReducido(consulta.matches);
    actualizar();
    consulta.addEventListener('change', actualizar);
    return () => consulta.removeEventListener('change', actualizar);
  }, []);

  useEffect(() => {
    const actualizar = () => setPestanaVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', actualizar);
    return () => document.removeEventListener('visibilitychange', actualizar);
  }, []);

  useEffect(() => {
    const elemento = contenedor.current;
    if (!elemento || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(
      ([entrada]) => setVisible(entrada.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(elemento);
    return () => observer.disconnect();
  }, []);

  const puedeAvanzar =
    imagenes.length > 1 &&
    !hover &&
    !foco &&
    !toque &&
    visible &&
    pestanaVisible &&
    !movimientoReducido;

  useEffect(() => {
    if (!puedeAvanzar) return undefined;
    const temporizador = window.setInterval(() => {
      setIndice((actual) => (actual + 1) % imagenes.length);
    }, intervalo);
    return () => window.clearInterval(temporizador);
  }, [puedeAvanzar, intervalo, imagenes.length]);

  if (imagenes.length === 0) {
    return (
      <div className="carrusel carrusel--vacio" role="img" aria-label={`${titulo}: imágenes pendientes`}>
        Imágenes pendientes
      </div>
    );
  }

  const actual = imagenes[indice];
  const imagenFallida = errores.has(actual.src);

  const mover = (direccion: number) => {
    setIndice((actualIndice) => (actualIndice + direccion + imagenes.length) % imagenes.length);
  };

  const terminarDeslizamiento = (evento: PointerEvent<HTMLDivElement>) => {
    const inicio = inicioDeslizamiento.current;
    inicioDeslizamiento.current = null;
    setToque(false);
    if (inicio === null || imagenes.length < 2) return;
    const distancia = evento.clientX - inicio;
    if (Math.abs(distancia) > 48) mover(distancia < 0 ? 1 : -1);
  };

  return (
    <div
      aria-label={titulo}
      aria-live={puedeAvanzar ? 'off' : 'polite'}
      aria-roledescription="carrusel"
      className="carrusel"
      onBlur={(evento) => {
        if (!evento.currentTarget.contains(evento.relatedTarget)) setFoco(false);
      }}
      onFocus={() => setFoco(true)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onPointerCancel={() => {
        inicioDeslizamiento.current = null;
        setToque(false);
      }}
      onPointerDown={(evento) => {
        if (evento.pointerType !== 'mouse') {
          inicioDeslizamiento.current = evento.clientX;
          setToque(true);
        }
      }}
      onPointerUp={terminarDeslizamiento}
      onKeyDown={(evento) => {
        if (evento.key === 'ArrowLeft') mover(-1);
        if (evento.key === 'ArrowRight') mover(1);
      }}
      ref={contenedor}
      role="region"
      tabIndex={0}
    >
      <div className="carrusel__marco">
        {imagenFallida ? (
          <div className="carrusel__pendiente" role="img" aria-label={`Imagen pendiente: ${actual.src.split('/').pop()}`}>
            <span>Imagen pendiente</span>
            <strong>{actual.src.split('/').pop()}</strong>
          </div>
        ) : (
          <img
            alt={actual.alt}
            className="carrusel__imagen"
            key={actual.src}
            loading="lazy"
            onError={() =>
              setErrores((anteriores) => new Set(anteriores).add(actual.src))
            }
            src={actual.src}
          />
        )}
      </div>

      {imagenes.length > 1 && (
        <div className="carrusel__controles">
          <button
            aria-label="Imagen anterior"
            className="carrusel__flecha"
            onClick={() => mover(-1)}
            type="button"
          >
            <span aria-hidden="true">‹</span>
          </button>
          <div aria-label="Seleccionar imagen" className="carrusel__puntos">
            {imagenes.map((imagen, posicion) => (
              <button
                aria-current={indice === posicion ? 'true' : undefined}
                aria-label={`Imagen ${posicion + 1} de ${imagenes.length}`}
                className={`carrusel__punto${indice === posicion ? ' carrusel__punto--activo' : ''}`}
                key={imagen.src}
                onClick={() => setIndice(posicion)}
                type="button"
              />
            ))}
          </div>
          <button
            aria-label="Imagen siguiente"
            className="carrusel__flecha"
            onClick={() => mover(1)}
            type="button"
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default Carrusel;
