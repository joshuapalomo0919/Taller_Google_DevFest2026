import { evento } from '../../data/evento';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div aria-hidden="true" className="footer__arcoiris" />
      <div className="footer__contenido">
        <a
          href={evento.urlOficial}
          rel="noopener noreferrer"
          target="_blank"
        >
          {evento.autores[0]} y {evento.autores[1]} · DevFest 2026 Google
        </a>
        <p>Proyecto personal. No es un sitio oficial de Google ni de GDG.</p>
      </div>
    </footer>
  );
}

export default Footer;
