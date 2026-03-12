import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Alphabets from "./pages/Alphabets"
import Numbers from "./components/Numbers";
import Animals from "./pages/Animals";
import Birds from "./pages/Birds";
import Colors from "./pages/colors";
import Fruits from "./pages/Fruits";
import Vegetables from "./pages/Vegetables";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/alphabets" element={<Alphabets />} />
      <Route path="/numbers" element={<Numbers />} />
      <Route path="/animals" element={<Animals />} />
      <Route path="/birds" element={<Birds />} />
      <Route path="/colors" element={<Colors />} />
      <Route path="/fruits" element={<Fruits />} />
      <Route path="/vegetables" element={<Vegetables />} />
      

    </Routes>
  )
}

export default App