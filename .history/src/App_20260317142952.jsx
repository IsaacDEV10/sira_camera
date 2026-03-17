import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

const App = () => {
  return (
  
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<PaginaInicial />} />

        <Route path="/Values" element={<Values />} />

        <Route path="/Equipe" element={<Equipe />} />

        <Route path="/Servico" element={<Servico />} />

        <Route path="/Contato" element={<Contato />} />

      </Routes>
    </BrowserRouter>
  );
}


export default App;