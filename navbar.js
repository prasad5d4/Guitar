// import './navbar.css';

// function Navbar() {
//   return (
//     <div className="navbar">
//       <h2 className="music">Music Melody</h2>

//       <div className="nav-buttons">
//         <button>Home</button>
//         <button>About</button>
//         <button>Contact</button>
//         <button>Login</button>
//       </div>
//     </div>
//   );
// }

// export default Navbar;

//   import { useState } from "react";

// function Navbar({ students }) {
//   return (
//     <>
//       <h2>Home Component</h2>

//       <ul>
//         {students.map((stu, index) => (
//           <li key={index}>
//             Name: {stu.name}, 
//             Age: {stu.age}, 
//             Course: {stu.course}
//           </li>
//         ))}
//       </ul>
//     </>
//   );
// }

// export default Navbar;

// import React from "react";
// import "./navbar.css"; 
// function Navbar() {
//   const menuItems = ["Home", "About", "Contact"];

//   return (
//     <nav className="navbar">
//       <h2 className="music">Music Melody</h2>
//       <ul className="nav-menu">
//         {menuItems.map((item, index) => (
//           <li key={index}>{item}</li>
//         ))}
//       </ul>
//     </nav>
//   );
// }

// export default Navbar;
import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="music">Music Melody</h2>
      <ul className="nav-menu">
        <li><Link to="/landing">Welcome</Link></li>
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/podcasts">Podcasts</Link></li>
        <li><Link to="/Reviews">Reviews</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/login">Login</Link> </li>
      </ul>
    </nav>
  );
}

export default Navbar;
