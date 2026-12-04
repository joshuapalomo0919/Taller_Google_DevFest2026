import './App.css';
import BotonesScroll from './components/BotonesScroll';
import Conclusion from './components/Conclusion';
import Conferencias from './components/Conferencias';
import Footer from './components/Footer';
import Galeria from './components/Galeria';
import Glosario from './components/Glosario';
import InicioGoogle from './components/InicioGoogle';
import Navbar from './components/Navbar';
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
