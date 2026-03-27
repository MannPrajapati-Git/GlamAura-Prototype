// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Form from "./pages/Form";
// import Aboutus from "./pages/Aboutus";
// import Navbar from "./components/Navbar";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/form" element={<Form />} />
//         <Route path="/Aboutus" element={<Aboutus />} />
//         <Route path="/Navbar" element={<Navbar/>} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import FitFinder from "./pages/FitFinder";
// import LookLence from "./pages/LookLence";
// import Reviews from "./pages/Reviews";
// import Account from "./pages/Account";
// import Navbar from "./components/Navbar";

// function App() {
//   return (
//     <Router>
//       {/* ✅ Navbar har page pe show hoga */}
//       <Navbar /> 
    
//       {/* ✅ Routing structure */}
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/home" element={<Home />} />
//         <Route path="/fitfinder" element={<FitFinder/>} />
//         <Route path="/looklence" element={<LookLence />} />
//         <Route path="/reviews" element={<Reviews />} />
//         <Route path="/account" element={<Account />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;



// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import FitFinder from "./pages/FitFinder";
// import LookLence from "./pages/LookLence";
// import Reviews from "./pages/Reviews";
// import Navbar from "./components/Navbar";

// // 🔥 Import GoldenBackdrop
// // import GoldenBackdrop from "./components/CommonEffects/GoldenBackDrops";
// import ContactUs from "./pages/ContactUs";
// import Login from "./pages/Login";

// function App() {
//   return (
//     <Router>
//       {/* ✨ Global background effect behind everything */}
//       {/* <GoldenBackdrop /> */}

//       {/* ✅ Navbar har page pe show hoga */}
//       <Navbar />

//       {/* ✅ Routing structure */}
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/home" element={<Home />} />
//         <Route path="/fitfinder" element={<FitFinder />} />
//         <Route path="/looklence" element={<LookLence />} />
//         <Route path="/reviews" element={<Reviews />} />
//         <Route path="/contactus" element={<ContactUs />} />
//         <Route path="/login" element={<Login />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;



import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import FitFinder from "./pages/FitFinder";
import LookLence from "./pages/LookLence";
import Reviews from "./pages/Reviews";
import Navbar from "./components/Navbar";
import ContactUs from "./pages/ContactUs";
import Login from "./pages/Login";

// ✅ Import ScrollToTop component
import ScrollToTop from "./Func/ScrollToTop"; // Make sure this file exists

function App() {
  return (
    <Router>
      {/* ✨ Scroll to top on route change */}
      <ScrollToTop />

      {/* ✅ Navbar har page pe show hoga */}
      <Navbar />

      {/* ✅ Routing structure */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/fitfinder" element={<FitFinder />} />
        <Route path="/looklence" element={<LookLence />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
