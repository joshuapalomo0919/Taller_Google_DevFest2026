import { useId, useState } from 'react';
import { type Tema } from '../../contex/google-context';
import useGoogle from '../../contex/useGoogle';
import './AcordeonTema.css';

const opciones: { valor: Tema; etiqueta: string }[] = [
  { valor: 'oscuro', etiqueta: 'Oscuro' },
  { valor: 'claro', etiqueta: 'Claro' },
  { valor: 'auto', etiqueta: 'Automático' },
];

function AcordeonTema() {
  const [abierto, setAbierto] = useState(false);
  const panelId = useId();
  const { tema, setTema } = useGoogle();

  return (
    <div className="apariencia">
      <button
        aria-controls={panelId}
        aria-expanded={abierto}
        className="apariencia__disparador"
        onClick={() => setAbierto((valor) => !valor)}
        type="button"
      >
        Apariencia
        <span aria-hidden="true" className="apariencia__chevron" />
      </button>
      <div
        className={`apariencia__envoltura${abierto ? ' apariencia__envoltura--abierta' : ''}`}
        id={panelId}
        aria-hidden={!abierto}
      >
        <fieldset className="apariencia__opciones" disabled={!abierto}>
          <legend className="apariencia__leyenda">Selecciona un tema</legend>
          {opciones.map((opcion) => (
            <label className="apariencia__opcion" key={opcion.valor}>
              <input
                checked={tema === opcion.valor}
                name="devfest-theme"
                onChange={() => setTema(opcion.valor)}
                type="radio"
                value={opcion.valor}
              />
              <span>{opcion.etiqueta}</span>
            </label>
          ))}
        </fieldset>
      </div>
    </div>
  );
}

export default AcordeonTema;
