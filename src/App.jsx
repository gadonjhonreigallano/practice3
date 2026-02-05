import './App.css'
import Home from './Home.jsx'
import Setting from './Setting.jsx'
import ContactUs from './ContactUs.jsx'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="app-header">
          <div className="brand">
            <h1>Client-Side Routing</h1>
          </div>

          <nav className="main-nav">
            <Link to="/">Home</Link>
            <Link to="/Setting">Setting</Link>
            <Link to="/ContactUs">Contact</Link>
          </nav>
        </header>

        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Setting" element={<Setting />} />
            <Route path="/ContactUs" element={<ContactUs />} />
          </Routes>
        </main>

        <footer className="app-footer">© 2026 Simple Design — Built with React</footer>
      </div>
    </BrowserRouter>
  )
}

export default App
