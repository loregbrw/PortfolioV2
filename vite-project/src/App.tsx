import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BackgroundOrbs from '@/components/ui/BackgroundAnimation';
import Home from '@/sections/Home';
import About from '@/sections/About';
import Experience from '@/sections/Experience';
import Skills from '@/sections/Skills';
import Education from '@/sections/Education';
import Projects from '@/sections/Projects';
import Contact from '@/sections/Contact';

const App = () => (
    <>
        <BackgroundOrbs />
        <Navbar />
        <main>
            <Home />
            <About />
            <Experience />
            <Skills />
            <Education />
            <Projects />
            <Contact />
        </main>
        <Footer />
    </>
);

export default App;

