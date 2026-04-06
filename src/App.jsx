import { BrowserRouter, Link, Routes, Route } from "react-router-dom"
import Ana from './pages/Ana'
import Detallar from './pages/Detallar'
import { SevimliProvider } from './context/SevimliContext'
import Sevimliler from "./pages/Sevimliler"

function App() {
  return (
    <>
      <SevimliProvider>
        <BrowserRouter>
          <nav className="bg-white/90 backdrop-blur-sm border-b border-gray-200 px-8 py-4 flex items-center justify-between shadow-sm sticky top-0 z-10">
            <span className="text-2xl font-bold text-purple-700">🎬 FilmAxtar</span>
            <div className="flex gap-8">
              <Link
                to="/"
                className="text-gray-600 hover:text-pink-500 font-medium transition"
              >
                Ana səhifə
              </Link>
              <Link
                to="/sevimliler"
                className="text-gray-600 hover:text-pink-500 font-medium transition"
              >
                ⭐ Sevimlilər
              </Link>
            </div>
          </nav>

          <Routes>
            <Route path="/" element={<Ana />}></Route>
            <Route path="/film/:id" element={<Detallar />}></Route>
            <Route path="/sevimliler" element={<Sevimliler />} />
          </Routes>
        </BrowserRouter>
      </SevimliProvider>
    </>
  )
}

export default App
