import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { PaymentPage } from "./pages/PaymentPage";
import { RegisterPage } from "./pages/RegisterPage";
function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-900 text-white">
        
        {/* Üst Menü */}
        <header className="border-b border-slate-700">
          <nav className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
            <span className="font-bold text-xl">FestAkademi</span>
            <div className="flex gap-4 text-sm">
              <Link to="/" className="hover:text-sky-400">Anasayfa</Link>
              <Link to="/login" className="hover:text-sky-400">Giriş</Link>
              <Link to="/payment" className="hover:text-sky-400">Ödeme</Link>
               <Link to="/register" className="hover:text-sky-400">kayıt ol</Link>
            </div>
          </nav>
        </header>

        {/* Sayfa İçeriği */}
        <main className="max-w-5xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;
