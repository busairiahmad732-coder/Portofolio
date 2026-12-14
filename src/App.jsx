import About from "./componen/About";
import Contact from "./componen/Contact";
import Experience from "./componen/Experience";
import Hero from "./componen/Hero";
import Projects from "./componen/Projects";
import Skill from "./componen/Skills";
import Navbar from "./componen/Navbar";
import Footer from "./componen/Footer";
import { Routes, Route } from "react-router-dom";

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

            {/* <Routes>
                <Route path="/beranda" element={<Hero />} />
                <Route path="/tentang" element={<About />} />
                <Route path="/keahlian" element={<Skill />} />
                <Route path="/proyek" element={<Projects />} />
                <Route path="/pengalaman" element={<Experience />} />
                <Route path="/kontak" element={<Contact />} />
            </Routes> */}

            <Footer />
        </>
    )
}

export default App