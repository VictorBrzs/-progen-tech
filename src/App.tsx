import Header from './components/Header';
import Hero from './components/Hero';
import Servicos from './components/Servicos';
import Portfolio from './components/Portfolio';
import Processo from './components/Processo';
import Diferenciais from './components/Diferenciais';
import Contato from './components/Contato';
import Footer from './components/Footer';
import WhatsAppFAB from './components/WhatsAppFAB';

function App() {
  return (
    <div className="min-h-screen bg-[#F9F6F0] text-[#1A1A1A] overflow-x-hidden">
      <Header />
      <Hero />
      <Servicos />
      <Portfolio />
      <Processo />
      <Diferenciais />
      <Contato />
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}

export default App;
