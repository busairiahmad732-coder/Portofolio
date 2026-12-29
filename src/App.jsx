import About from "./componen/About";
import Contact from "./componen/Contact";
import Experience from "./componen/Experience";
import Hero from "./componen/Hero";
import Projects from "./componen/Projects";
import Skill from "./componen/Skills";
import Navbar from "./componen/Navbar";
import Footer from "./componen/Footer";
import Reveal from "./Reveal";

function App() {
    return (
        <>
            <Navbar />

            <main className="min-h-screen w-full overflow-x-clip"
            >
                <Reveal delay={0.1}>
                    <Hero />
                </Reveal>

                <Reveal>
                    <About />
                </Reveal>

                <Reveal delay={0.1}>
                    <Skill />
                </Reveal>

                <Reveal delay={0.1}>
                    <Projects />
                </Reveal>

                <Reveal delay={0.1}>
                    <Experience />
                </Reveal>

                <Reveal delay={0.1}>
                    <Contact />
                </Reveal>
            </main>

            <Footer />
        </>
    );
}

export default App;