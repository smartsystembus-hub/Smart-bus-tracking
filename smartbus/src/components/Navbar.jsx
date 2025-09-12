// src/components/Navbar.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes } from '@fortawesome/free-solid-svg-icons';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, setUser } = useAuth();

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <nav className="bg-gray-800 p-4 text-white">
      <div className="container mx-auto flex justify-between items-center flex-wrap">
        <h1 className="text-xl font-bold">Smart Bus System</h1>

        {/* Hamburger menu for mobile */}
        <div className="block lg:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
            <FontAwesomeIcon icon={isOpen ? faTimes : faBars} size="lg" />
          </button>
        </div>

        {/* Regular links for desktop */}
        <div className="hidden lg:flex items-center space-x-4">
          <Link to="/search" className="hover:text-gray-300">Bus Search</Link>
          <Link to="/book" className="hover:text-gray-300">Bus Seat Book</Link>
          <Link to="/track" className="hover:text-gray-300">Bus Track</Link>
          <Link to="/my-booked-seats" className="hover:text-gray-300">My Booked Seats</Link>
        </div>
        <div className="hidden lg:flex items-center space-x-4">
          <span className="mr-4">Welcome, {user?.name}!</span> {/* Change user?.rollNumber to user?.name */}
          <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md">
            Logout
          </button>
        </div>

        <div className={`w-full lg:hidden ${isOpen ? 'block' : 'hidden'} mt-4`}>
          <div className="flex flex-col space-y-2">
            <Link to="/search" className="block hover:bg-gray-700 py-2 px-4 rounded" onClick={() => setIsOpen(false)}>Bus Search</Link>
            <Link to="/book" className="block hover:bg-gray-700 py-2 px-4 rounded" onClick={() => setIsOpen(false)}>Bus Seat Book</Link>
            <Link to="/track" className="block hover:bg-gray-700 py-2 px-4 rounded" onClick={() => setIsOpen(false)}>Bus Track</Link>
            <Link to="/my-booked-seats" className="block hover:bg-gray-700 py-2 px-4 rounded" onClick={() => setIsOpen(false)}>My Booked Seats</Link>
            <div className="border-t border-gray-700 my-2"></div>
            <span className="block py-2 px-4">Welcome, {user?.name}!</span> {/* Change user?.rollNumber to user?.name */}
            <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md">
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;