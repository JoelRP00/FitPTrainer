import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useState } from 'react'
import Formulario from './components/Formulario'
import Registrar from './components/Registrar'

function App() {
  

  return (
    <BrowserRouter>
      <Routes>
        <Route path= "/registrar" element={<Registrar/>} />
        <Route path= "/" element={<Formulario/>}/>
      </Routes>
    </BrowserRouter>
   
  )
}

export default App
