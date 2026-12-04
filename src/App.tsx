import './App.css';
import BotonesScroll from './components/navegacion/BotonesScroll';
import Navbar from './components/navegacion/Navbar';
import Conclusion from './components/conclusion/Conclusion';
import Conferencias from './components/conferencias/Conferencias';
import Footer from './components/estructura/Footer';
import Galeria from './components/galeria/Galeria';
import Glosario from './components/glosario/Glosario';
import InicioGoogle from './components/inicio/InicioGoogle';
import useScrollSpy from './hooks/useScrollSpy';
import { menu } from './data/evento';
import type { IdSeccion } from './data/evento';

const idsSecciones: IdSeccion[] = menu.map((item) => item.id);

function App() {
  useScrollSpy(idsSecciones);

  return (
    <>
      <a className="salto-contenido" href="#contenido">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido" tabIndex={-1}>
        <InicioGoogle />
        <Conferencias />
        <Galeria />
        <Glosario />
        <Conclusion />
      </main>
      <Footer />
      <BotonesScroll />
    </>
  );
}

export default App;
