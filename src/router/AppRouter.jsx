import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Navbar } from "../components/Navbar"
import { Home } from "../pages/Home"
import { Entities } from "../pages/Entities"

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/entities" element={<Entities />} />
      </Routes>
    </BrowserRouter>
  )
}