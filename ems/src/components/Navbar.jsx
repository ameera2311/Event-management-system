
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {  scroller } from 'react-scroll';
import { CalendarDays } from 'lucide-react';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
const handleAboutClick = () => {
  if (location.pathname !== '/') {
    navigate('/');
    setTimeout(() => {
      scroller.scrollTo('about', {
        smooth: true,
        duration: 500,
        offset: -70,
      });
    }, 500);
  } else {
    scroller.scrollTo('about', {
      smooth: true,
      duration: 500,
      offset: -70,
    });
  }
};


  return (
    <header className="flex justify-between items-center px-10 py-4 bg-white shadow-md">
      <div className="text-xl font-bold flex items-center text-blue-800">
         <CalendarDays className="h-6 w-6 mr-2 text-blue-900" />
         Event Hub
      </div>
     <nav className="flex items-center space-x-6 text-gray-700 font-medium">
  <Link to="/" className="hover:text-blue-600 transition">Home</Link>
  <Link to="/events" className="hover:text-blue-600 transition">Event</Link>

  <button
    onClick={handleAboutClick}
    className="hover:text-blue-600 transition"
  >
    About
  </button>

  <Link
    to="/login"
    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
  >
    Admin Login
  </Link>

  <Link
    to="/signup"
    className="border border-blue-600 text-blue-600 px-4 py-2 rounded hover:bg-blue-100 transition"
  >
    Admin Sign Up
  </Link>
</nav>

    </header>
  );
}

export default Navbar;
