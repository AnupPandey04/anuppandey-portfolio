import Navbar from './components/Navbar/Navbar'
import About from './components/About/About'
import Work from './components/Work/Work'
import Skills from './components/Skills/Skills'
import Experience from './components/Experience/Experience'
import Education from './components/Education/Education'
import Certificates from './components/Certificates/Certificates'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import PointerGlow from './components/PointerGlow'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <About />
        <Work />
        <Skills />
        <div className="wrap history">
          <Experience />
          <Education />
        </div>
        <Certificates />
        <Contact />
      </main>
      <Footer />
      <PointerGlow />
    </>
  )
}
