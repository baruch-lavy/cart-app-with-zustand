import './assets/css/main.css'



import { BrowserRouter as Router, Routes, Route } from 'react-router'
import Navbar from './components/Navbar'
import ShopPage from './pages/ShopPage'
import CartPage from './pages/CartPage'

function App() {

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route element={<Navbar/>} />
        <Route index element={<ShopPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route/>
      </Routes>
    </Router>
  )
}

export default App
