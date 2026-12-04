import { useEffect, useState } from 'react';
import useGoogle from '../../contex/useGoogle';
import { menu } from '../../data/evento';
import './BotonesScroll.css';

function BotonesScroll() {
  const [mostrarArriba, setMostrarArriba] = useState(false);
  const { seccionActiva, irA } = useGoogle();
  const indice = menu.findIndex((item) => item.id === seccionActiva);
  const anterior = indice > 0 ? menu[indice - 1] : undefined;
  const siguiente = indice >= 0 && indice < menu.length - 1 ? menu[indice + 1] : undefined;

  useEffect(() => {
    const actualizar = () => setMostrarArriba(window.scrollY > window.innerHeight);
    actualizar();
    window.addEventListener('scroll', actualizar, { passive: true });
    return () => window.removeEventListener('scroll', actualizar);
  }, []);

  return (
    <nav aria-label="Controles para recorrer las secciones" className="botones-scroll">
      <button
        aria-label={anterior ? `Sección anterior: ${anterior.etiqueta}` : 'No hay sección anterior'}
        disabled={!anterior}
        onClick={() => anterior && irA(anterior.id)}
        type="button"
      >
        <span aria-hidden="true">‹</span>
      </button>
      <button
        aria-label={siguiente ? `Sección siguiente: ${siguiente.etiqueta}` : 'No hay sección siguiente'}
        disabled={!siguiente}
        onClick={() => siguiente && irA(siguiente.id)}
        type="button"
      >
        <span aria-hidden="true">›</span>
      </button>
      {mostrarArriba && (
        <button
          aria-label="Volver arriba"
          onClick={() => irA('inicio')}
          type="button"
        >
          <span aria-hidden="true">↑</span>
        </button>
      )}
    </nav>
  );
}

export default BotonesScroll;
