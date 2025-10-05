import { Toaster } from "react-hot-toast";
import { Routes, Route } from "react-router-dom";
import Layout from "./pages/Layout";
import List from "./pages/List";
import ProductDetail from "./pages/ProductDetail";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<List />} />
          <Route path="product/:id" element={<ProductDetail />} />
        </Route>
      </Routes>
      <Toaster />
    </div>
  );
}

export default App;

