import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Teshis from './pages/Teshis.jsx'
import Rehber from './pages/Rehber.jsx'
import Yardim from './pages/Yardim.jsx'
import Etki from './pages/Etki.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="teshis" element={<Teshis />} />
        <Route path="rehber" element={<Rehber />} />
        <Route path="yardim" element={<Yardim />} />
        <Route path="etki" element={<Etki />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
