import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  GoogleContext,
  SeccionActivaSetterContext,
  type Tema,
} from './google-context';
import type { IdSeccion } from '../data/evento';

function leerTemaGuardado(): Tema {
  const guardado = window.localStorage.getItem('devfest-theme');
  return guardado === 'claro' || guardado === 'oscuro' || guardado === 'auto'
    ? guardado
    : 'oscuro';
}

export function GoogleProvider({ children }: { children: ReactNode }) {
  const [tema, setTema] = useState<Tema>(() =>
    typeof window === 'undefined' ? 'oscuro' : leerTemaGuardado(),
  );
  const [sistemaOscuro, setSistemaOscuro] = useState(false);
  const [seccionActiva, setSeccionActiva] = useState<IdSeccion>('inicio');

  useEffect(() => {
    const consulta = window.matchMedia('(prefers-color-scheme: dark)');
    const actualizar = () => setSistemaOscuro(consulta.matches);
    actualizar();
    consulta.addEventListener('change', actualizar);
    return () => consulta.removeEventListener('change', actualizar);
  }, []);

  const temaActivo = tema === 'auto' ? (sistemaOscuro ? 'oscuro' : 'claro') : tema;

  useEffect(() => {
    document.documentElement.dataset.theme = temaActivo === 'oscuro' ? 'dark' : 'light';
    window.localStorage.setItem('devfest-theme', tema);
  }, [tema, temaActivo]);

  const irA = useCallback((id: IdSeccion) => {
    const destino = document.getElementById(id);
    if (!destino) {
      console.warn(`No se encontró la sección "${id}" para navegar.`);
      return;
    }

    destino.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    });
  }, []);

  const value = useMemo(
    () => ({
      tema,
      setTema,
      temaActivo,
      seccionActiva,
      setSeccionActiva,
      irA,
    }),
    [tema, temaActivo, seccionActiva, irA],
  );

  return (
    <SeccionActivaSetterContext.Provider value={setSeccionActiva}>
      <GoogleContext.Provider value={value}>{children}</GoogleContext.Provider>
    </SeccionActivaSetterContext.Provider>
  );
}