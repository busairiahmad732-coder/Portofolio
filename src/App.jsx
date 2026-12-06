import About from "./componen/About";
import Contact from "./componen/Contact";
import Experience from "./componen/Experience";
import Hero from "./componen/Hero";
import Projects from "./componen/Projects";
import Skill from "./componen/Skills";
import Navbar from "./componen/Navbar";
import Footer from "./componen/Footer";

function App() {
    return (
        <>

            <Navbar />

            <main>
                <Hero />
                <About />
                <Skill />
                <Projects />
                <Experience />
                <Contact />
            </main>

            <Footer />
        </>
    )
}

export default App