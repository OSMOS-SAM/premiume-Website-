import { Routes, Route } from 'react-router-dom'
import Landing from './Landing'
import Produit from './pages/Produit'
import Devis from './pages/Devis'
import ChatAssistant from './components/ChatAssistant'

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/produit" element={<Produit />} />
        <Route path="/devis" element={<Devis />} />
        <Route path="/devis/:cas" element={<Devis />} />
      </Routes>
      <ChatAssistant />
    </>
  )
}
