import { Route, Routes } from 'react-router'
import './App.css'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Page404 from './pages/Page404.jsx'
import VagaDetalhe from './pages/VagaDetalhe.jsx'
import PublicarVaga from './pages/PublicarVaga'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/vaga/:id" element={<VagaDetalhe />} />
      <Route path="/publicar-vaga" element={<PublicarVaga />} />
      <Route path="*" element={<Page404 />} />
    </Routes>
  )
}

export default App