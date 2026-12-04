import { useEffect, useRef, useState } from 'react';
import useGoogle from '../../contex/useGoogle';
import { menu } from '../../data/evento';
import AcordeonTema from './AcordeonTema';
import './Navbar.css';

function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const botonMenu = useRef<HTMLButtonElement>(null);
  const { irA, seccionActiva } = useGoogle();

  useEffect(() => {
    if (!menuAbierto) return undefined;
    const overflowPrevio = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const cerrarConEscape = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') {
        setMenuAbierto(false);
        botonMenu.current?.focus();
      }
    };
    window.addEventListener('keydown', cerrarConEscape);
    return () => {
      document.body.style.overflow = overflowPrevio;
      window.removeEventListener('keydown', cerrarConEscape);
    };
  }, [menuAbierto]);

  useEffect(() => {
    const cerrarEnEscritorio = () => {
      if (window.innerWidth >= 860) setMenuAbierto(false);
    };
    window.addEventListener('resize', cerrarEnEscritorio);
    return () => window.removeEventListener('resize', cerrarEnEscritorio);
  }, []);

  const navegar = (id: (typeof menu)[number]['id']) => {
    setMenuAbierto(false);
    irA(id);
  };

  return (
    <header className="navbar">
      <div className="navbar__interior">
        <a
          aria-label="DevFest Bogotá 2026, inicio"
          className="navbar__marca"
          href="#inicio"
          onClick={(evento) => {
            evento.preventDefault();
            navegar('inicio');
          }}
        >
          <span aria-hidden="true" className="navbar__puntos">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span>DevFest 2026</span>
        </a>

        <button
          aria-controls="navbar-navegacion"
          aria-expanded={menuAbierto}
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          className={`navbar__hamburguesa${menuAbierto ? ' navbar__hamburguesa--abierta' : ''}`}
          onClick={() => setMenuAbierto((abierto) => !abierto)}
          ref={botonMenu}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>

        <div
          className={`navbar__contenido${menuAbierto ? ' navbar__contenido--abierto' : ''}`}
          id="navbar-navegacion"
        >
          <nav aria-label="Navegación principal" className="navbar__nav">
            {menu.map((item) => (
              <a
                aria-current={seccionActiva === item.id ? 'location' : undefined}
                className={`navbar__enlace${seccionActiva === item.id ? ' navbar__enlace--activo' : ''}`}
                href={`#${item.id}`}
                key={item.id}
                onClick={(evento) => {
                  evento.preventDefault();
                  navegar(item.id);
                }}
              >
                {item.etiqueta}
              </a>
            ))}
          </nav>
          <AcordeonTema />
        </div>
      </div>
      {menuAbierto && (
        <button
          aria-label="Cerrar menú de navegación"
          className="navbar__fondo"
          onClick={() => setMenuAbierto(false)}
          tabIndex={-1}
          type="button"
        />
      )}
    </header>
  );
}

export default Navbar;
