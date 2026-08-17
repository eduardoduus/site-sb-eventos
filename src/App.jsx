import Header from "./components/Header";
import Hero from "./components/Hero";
import Sobre from "./components/Sobre";
import Experiencias from "./components/Experiencias";
import Servicos from "./components/Servicos";
import Galeria from "./components/Galeria";
import Diferenciais from "./components/Diferenciais";
import Depoimentos from "./components/Depoimentos";
import CtaFinal from "./components/CtaFinal";
import InstagramSection from "./components/InstagramSection";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

function App() {
  return (
    <div className="overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Experiencias />
        <Servicos />
        <Galeria />
        <Diferenciais />
        <Depoimentos />
        <CtaFinal />
        <InstagramSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
