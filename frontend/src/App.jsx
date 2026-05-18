import { BrowserRouter as Router, Routes, Route } from "react-router";
import Home from "./pages/Home"
import Login from "./pages/Login"
import Products from "./pages/Products"

function App() {
  return(
    <>
    <Router>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<Login />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </Router>
    </>
  )
}

export default App