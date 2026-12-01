import { useState } from "react"
import { useParams } from "react-router"

export default function SingleProductPage() {
 const {id} = useParams()

  const [product, setProduct] = useState(null);

  

  return (
    <section className="container">
     <h1>Product</h1>
    </section>
  )
}