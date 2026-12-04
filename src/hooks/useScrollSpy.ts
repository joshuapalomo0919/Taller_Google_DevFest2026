import { useContext, useEffect } from 'react';
import { SeccionActivaSetterContext } from '../contex/google-context';
import type { IdSeccion } from '../data/evento';

function useScrollSpy(ids: readonly IdSeccion[]) {
  const setSeccionActiva = useContext(SeccionActivaSetterContext);
  if (!setSeccionActiva) {
    throw new Error('useScrollSpy debe usarse dentro de GoogleProvider.');
  }

  useEffect(() => {
    const elementos = ids
      .map((id) => document.getElementById(id))
      .filter((elemento): elemento is HTMLElement => elemento !== null);

    if (elementos.length === 0) {
      console.warn('useScrollSpy no encontró secciones para observar.');
      return;
    }

    const proporciones = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          proporciones.set(
            entrada.target.id,
            entrada.isIntersecting ? entrada.intersectionRatio : 0,
          );
        }
        const visible = [...proporciones.entries()].reduce<
          [string, number] | null
        >((mejor, actual) => (mejor === null || actual[1] > mejor[1] ? actual : mejor), null);
        if (visible && visible[1] > 0) {
          const id = ids.find((seccionId) => seccionId === visible[0]);
          if (id) setSeccionActiva(id);
        }
      },
      { rootMargin: '-15% 0px -60% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75] },
    );

    elementos.forEach((elemento) => observer.observe(elemento));
    return () => observer.disconnect();
  }, [ids, setSeccionActiva]);
}

export default useScrollSpy;
