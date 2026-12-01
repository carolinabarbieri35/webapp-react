
import { useEffect } from "react";
import { useState } from "react"
import { backendApi } from "../libs/vars";
import Loader from "../components/ui/Loader";
import { Link } from "react-router";

export default function ProductPage() {

  const [products, setProducts] = useState ([]);
  const [loading, setLoading]=  useState(false)


  // fetch dei prodotti
  useEffect (() => {
   async function fetchProducts () {
    setLoading(true);
      const response = await fetch(`${backendApi}product`);
      const data = await response.json()
      console.log(data);
       setProducts(data);
       setLoading(false);
    }

    fetchProducts();
  }, []);


  return (
    <section className="py-5 bg-white min-vh-100">
      <div className="container">
        <div className="row justify-content-center text-center mb-5 pb-3 border-bottom border-light-subtle">
          <div className="col-lg-7">
            <span className="text-uppercase text-secondary small fw-semibold">Collezione</span>
            <h1 className="display-6 fw-semibold text-dark mt-2 mb-3">I nostri{" "}
              <span className="fw-light fst-italic text-secondary">essenziali</span>
            </h1>
            <p className="text-secondary fw-light mb-0">Formule delicate e ingredienti naturali selezionati per valorizzare la tua bellezza ogni giorno</p>
        {loading && <Loader />}
          </div>
        </div>

        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
          {products.map((product) => (
            <div className="col" key={product.id}>
              <div className="card h-100 border border-light-subtle rounded-0 bg-white">
               <div className="bg-light-subtle border-bottom border-light-subtle d-flex align-items-center justify-content-center" style={{height: "180px"}}>
                <span className="fst-italic fw-light text-secondary small">Lumina n. {product.id}</span>
                </div>
                <div className="card-body d-flex flex-column text-center p-4">
                  <p className="fw-light fst-italic text-secondary mb-4">€ {Number(product.price).toFixed(2)}</p>
                  <div className="mt-auto">
                  <h5 className="card-title fs-6 fw-semibold text-dark mb-1">
                     <Link to={`/product/${product.id}`} className= "text-dark text-decoration-none">
                  {product.name}
                  </Link>
                  </h5>
                    <button className="btn btn-outline-dark w-100 rounded-0 py-2 small text-uppercase fw-semibold">Aggiungi</button>
                  </div>
                  </div> 
              </div>
            </div>
          ))}
          </div>
      </div>




    </section>
  )
}