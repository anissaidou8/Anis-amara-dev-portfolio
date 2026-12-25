import Footer from "../components/Footer/Footer";
import Hero from "../components/Hero/Hero";
import About from "./About";
import Contact from "./Contact";
import Projects from "./Projects";
import Skills from "./Skills";

function Home() {
    return (
        <>
                <section>
        <Hero />
        <About />
        <Skills />
        <Projects />
                            <Contact />
            <Footer/>
                            
                </section>     
        </>
      )
}
  
export default Home;