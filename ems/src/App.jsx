import React from 'react';
import { Element } from 'react-scroll';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import UpcomingEvents from './components/UpcomingEvents';
import About from './components/About';

import Events from './pages/Event';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './Dashboard/AdminDashBoard';




function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
      
        <Route
          path="/"
          element={
            <>
              <Hero />
             <Element name="upcoming">
        <UpcomingEvents />
      </Element>
              <Element name="about">
                <About />
                 </Element>
              <Footer />
            </>
          }
        />

     
       
       
        <Route path="/events" element={<Events />} />
       
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        <Route path="/event-list" element={<Events />} />
        <Route path="/admin-Dashboard" element={<AdminDashboard />} />
      </Routes>

    </Router>
  );
}

export default App;
