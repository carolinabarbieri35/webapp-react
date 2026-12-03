import { useParams } from "react-router"
import ProductForm from "../components/feature/ProductForm";

export default function UpdateProductPage() {
 const {id} = useParams();
  return (
    <section>
     <h1>Modifica le info del prodotto {id}</h1>
     <ProductForm updateId={id}  />
    </section>
  )
}