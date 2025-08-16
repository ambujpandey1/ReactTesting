import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <div className="text-2xl font-bold">
        <Link to="/">MyApp</Link>
      </div>
      <ul className="flex space-x-6">
        <li>
          <Link to="/" className="hover:text-yellow-300">
            Home
          </Link>
        </li>
        <li>
          <Link to="/about" className="hover:text-yellow-300">
            About
          </Link>
        </li>
        <li>
          <Link to="/services" className="hover:text-yellow-300">
            Services
          </Link>
        </li>
        <li>
          <Link to="/contact" className="hover:text-yellow-300">
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
