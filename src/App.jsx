import Header from './components/Header'
import Home from './components/Home'
import Catalogo from './components/Catalogo'
import Contato from './components/Contato'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Home />
        <Catalogo />
        <Contato />
      </main>
      <Footer />
    </div>
  )
}

export default App
