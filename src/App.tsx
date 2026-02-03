import { Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation.js";
import HelloWorld from "./components/HelloWorld.js";
import HelloUniverse from "./components/HelloUniverse.js";
import Calculator from "./components/Calculator.js";

function App() {
  return (
    <div>
      <Navigation />
      <main className="content">
        <Routes>
          <Route path="/" element={<HelloWorld />} />
          <Route path="/universe" element={<HelloUniverse />} />
          <Route path="/calculator" element={<Calculator />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
