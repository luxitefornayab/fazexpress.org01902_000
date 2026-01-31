import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ConvoCore } from './components/ConvoCore';
import { Home } from './pages/Home';
import { Registration } from './pages/Registration';
import { Account } from './pages/Account';
import { About } from './pages/About';
import { BuyFromUs } from './pages/BuyFromUs';
import { SellToUs } from './pages/SellToUs';
import { FAQs } from './pages/FAQs';
import { Contact } from './pages/Contact';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/buy-from-us" element={<BuyFromUs />} />
          <Route path="/sell-to-us" element={<SellToUs />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/account" element={<Account />} />
        </Routes>
        <Footer />
        <ConvoCore />
      </div>
    </BrowserRouter>
  );
}

export default App;
