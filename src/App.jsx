import { BrowserRouter, Route, Routes } from "react-router"
import HomePage from "./pages/HomePage"
import CartPage from "./pages/CartPage"
import AppLayout from "./layouts/AppLayout"
import NotFoud from "./pages/NotFoud"
import SingleProductPage from "./pages/SingleProductPage"
import NewProductPage from "./pages/NewProductPage"
import UpdateProductPage from "./pages/UpdateProductPage"



function App() {
 

  return (
   <BrowserRouter>
   <Routes>
    <Route element = {<AppLayout />}>
      <Route path="/" element={<HomePage />} />
      <Route path = "/cart" element = {<CartPage />} />
      <Route path = "/product/:id" element = {<SingleProductPage />} /> 
      <Route path= "/new-product" element= {<NewProductPage />} />
      <Route path='/update-product/:id' element={<UpdateProductPage />} />
      <Route path = "*" element = {<NotFoud />} />
    </Route>
   </Routes>
   </BrowserRouter>
  )
}

export default App
