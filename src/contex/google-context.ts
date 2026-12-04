import { createContext, type Dispatch, type SetStateAction } from 'react';
import type { IdSeccion } from '../data/evento';

export type Tema = 'claro' | 'oscuro' | 'auto';

export interface GoogleContextValue {
  tema: Tema;
  setTema: Dispatch<SetStateAction<Tema>>;
  temaActivo: Exclude<Tema, 'auto'>;
  seccionActiva: IdSeccion;
  setSeccionActiva: Dispatch<SetStateAction<IdSeccion>>;
  irA: (id: IdSeccion) => void;
}

export const GoogleContext = createContext<GoogleContextValue | null>(null);
export const SeccionActivaSetterContext =
  createContext<Dispatch<SetStateAction<IdSeccion>> | null>(null);
