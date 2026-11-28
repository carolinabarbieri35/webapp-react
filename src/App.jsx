import { BrowserRouter, Route, Routes } from "react-router"
import HomePage from "./pages/HomePage"
import ProductPage from "./pages/ProductPage"
import CartPage from "./pages/CartPage"
import AppLayout from "./layouts/AppLayout"



function App() {
 

  return (
   <BrowserRouter>
   <Routes>
    <Route element = {<AppLayout />}>
      <Route path="/" element={<HomePage />} />
      <Route path = "/product" element = {<ProductPage />} />
      <Route path = "cart" element = {<CartPage />} />
    </Route>
   </Routes>
   </BrowserRouter>
  )
}

export default App
