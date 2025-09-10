import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import Curso from './pages/Curso';
import NuevoCurso from './pages/Nuevo-curso';
import Evaluacion from './pages/Evaluacion';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Home />} />
          <Route path="curso/:cursoId" element={<Curso />} />
          <Route path="nuevo-curso" element={<NuevoCurso />} />
          <Route path="evaluacion/:leccionId" element={<Evaluacion />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);