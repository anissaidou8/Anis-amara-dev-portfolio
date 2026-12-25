import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import NotFound from "./pages/NotFound";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";
import ScrollTop from "./components/Footer/ScrollTop"
import Login from "./admin/Login"
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from "react";
import Dashboard from "./admin/Dashboard";
import ProtectedRoute from "./admin/ProtectedRoutes";



function App() {
   useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
       easing: 'ease-out',
    });
    
    AOS.refresh();
  }, []);
  
  return (
    <>
      <ScrollTop/>
      <Routes>
      
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
        <Route path="/admin" element={<Login />} />
            
        <Route path="/dashboard" element={
         <ProtectedRoute>
              <Dashboard />
         </ProtectedRoute> 
        } />
            
      <Route path="*" element={<NotFound />} />
    </Routes>
     </>
    
  );
}

export default App;