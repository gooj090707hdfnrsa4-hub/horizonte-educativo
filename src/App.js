import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Inicio from './pages/Inicio';
import MetodologiasAgiles from './pages/MetodologiasAgiles';
import FrameworksWeb from './pages/FrameworksWeb';
import HabitosEstudio from './pages/HabitosEstudio';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/metodologias-agiles" element={<MetodologiasAgiles />} />
            <Route path="/frameworks-web" element={<FrameworksWeb />} />
            <Route path="/habitos-estudio" element={<HabitosEstudio />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
