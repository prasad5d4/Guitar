// import './App.css';
// import Navbar from './navbar/navbar.js';
  

//   let student = [
//     { name: "Naidu", age: 24, course: "MERN" },
//     { name: "Kiran", age: 25, course: "MERN" },
//     { name: "Balu", age: 23, course: "MERN" }
//   ];

// function App() {
//   return (
//     <>
//  <Navbar students={student}  />
//      </>
//   );
// }
// import Landing from "./Landing/Landing";
// import "./App.css";
// import About from './About/about.js';
// import Contact from './contact/contact.js';
// import Home from './Home/home.js';

// function App() {
//   return (
//     <div className="App">
//       <Landing />
//       <Home/>
//       <About/>
//       <Contact/>
//     </div>
//   );
// }

// export default App;
// import { Routes, Route } from "react-router-dom";

 import Landing from "./Landing/Landing";
 import Home from "./Home/home";
// import About from "./About/about";
// import Contact from "./contact/contact";
// import "./App.css";

// function App() {
//   return (
//     <div className="App">
//       <Routes>
//         <Route path="/" element={<Landing />} />
//         <Route path="/home" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>
//     </div>
//   );
// }

// export default App;
import { Routes, Route } from "react-router-dom";
//import Landing from "./Landing";
//import Home from "./Home";
import About from "./About/about";
import Contact from "./contact/contact";
import "./App.css";
import Navbar from "./navbar/navbar";
import Podcasts from "./Podcasts/Podcasts";
import Reviews from "./Reviews/Reviews";
import Login from "./Login/Login";
import UsersTable from "./Apii/Apii";

function App() {
  return (
    <div className="App">
      <Navbar/>
      {/* <Routes>
        <Route path="/Landing" element={<Landing />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Podcasts"element={<Podcasts />} />
        <Route path="/Reviews" element={<Reviews />} />
      </Routes> */}
      <UsersTable />
    </div>
  );
}

export default App;
