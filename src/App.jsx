// import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Main from './components/Main'
import Home from './components/Home';
import Blog from './components/Blog';
import IOT from './components/IOT';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navbar />} />
        <Route path="/main" element={<Main />} />
        <Route path="/home" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/" element={<Navbar/>} />
        <Route path="/IOT" element={<IOT/>} />
      </Routes>
    </Router>
  );
}

export default App;
