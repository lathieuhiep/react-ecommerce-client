import './App.css'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import MainLayout from "./components/layout/MainLayout.tsx";
import ProductList from "./pages/products/ProductList.tsx";

function App() {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<ProductList />}></Route>
            </Route>
        </Routes>
    </BrowserRouter>
  )
}

export default App
