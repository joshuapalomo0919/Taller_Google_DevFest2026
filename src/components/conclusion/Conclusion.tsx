import { conclusion } from '../../data/evento';
import './Conclusion.css';

const colores = ['azul', 'rojo', 'amarillo', 'verde'] as const;

function Conclusion() {
  return (
    <section
      aria-labelledby="conclusion-titulo"
      className="conclusion"
      id="conclusion"
    >
      <div className="app__contenedor">
        <div className="conclusion__rejilla">
          <div className="conclusion__texto">
            <p className="conclusion__sobrelinea">Lo que nos llevamos</p>
            <h2 id="conclusion-titulo">{conclusion.titulo}</h2>
            {conclusion.parrafos.map((parrafo) => (
              <p className="conclusion__parrafo" key={parrafo}>
                {parrafo}
              </p>
            ))}

            <ol className="conclusion__aprendizajes">
              {conclusion.aprendizajes.map((aprendizaje) => (
                <li
                  className={`conclusion__aprendizaje conclusion__aprendizaje--${colores[aprendizaje.conferencia - 1]}`}
                  key={aprendizaje.conferencia}
                >
                  <span>{aprendizaje.conferencia}</span>
                  <p>{aprendizaje.frase}</p>
                </li>
              ))}
            </ol>
            <p className="conclusion__cierre">{conclusion.cierre}</p>
          </div>

          <div className="conclusion__video">
            <h3>{conclusion.videoTitulo}</h3>
            {conclusion.videoUrl ? (
              <div className="conclusion__marco-video">
                <iframe
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  src={conclusion.videoUrl}
                  title={conclusion.videoTitulo}
                />
              </div>
            ) : (
              <div
                aria-label="El video llegará pronto"
                className="conclusion__video-pendiente"
                role="img"
              >
                <span aria-hidden="true" className="conclusion__play">
                  ▶
                </span>
                <p>El video llegará pronto</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Conclusion;
