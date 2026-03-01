
import Navba from "./comp/Navbar"
import Home from "./pages/Home"
import About from "./pages/About"
import Clints from "./pages/clints"
import Contact from "./pages/contact"
import Footer from "./comp/Footer";

import { Routes, Route } from "react-router-dom"


function App() {
  return (
    <>
 
    <Navba/>
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path='/clints' element={<Clints />} />
          <Route path='/contact' element={<Contact />} />
     
        </Routes>
        <Footer/>
   
      </div>
    </>
  )
}

export default App
