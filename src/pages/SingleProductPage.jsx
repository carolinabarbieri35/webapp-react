import { useEffect } from "react";
import { useState } from "react"
import { Link, useNavigate, useParams } from "react-router"
import { backendApi } from "../libs/vars";
import Loader from "../components/ui/Loader";
import DeleteProduct from "../components/feature/DeleteProduct";

export default function SingleProductPage() {
 const {id} = useParams()
 const navigate =  useNavigate()

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('');
  

  useEffect(() => {
   async function fetchProduct() {
    setLoading(true)
    setError(null);

    try {
   const response = await fetch(`${backendApi}product/${id}`)
   if(!response.ok) {
    if(response.status===404){
     navigate('/404');
     return;
    } else{
    throw new Error('Error fetching data, please try later');
   }
   }

   const data = await response.json()
   setProduct(data);
   localStorage.setItem("lastProductId", id);
   }catch (e) {
    console.log(e.message);
    setError(e.message) 
   } finally {
    setLoading(false);
   }
   }

   fetchProduct()
  }, [id, navigate])



 

  return (<section className="container py-5">
      {/* torna indietro */}
      <nav className="mb-5">
        <Link
          to="/"
          className="text-decoration-none text-secondary small text-uppercase"
          style={{ letterSpacing: "0.1em" }}
        >
          &larr; Torna alla collezione
        </Link>
      </nav>

      {loading && <Loader />}

      {/* Messaggio di errore coerente con lo stile minimalista */}
      {!loading && error && (
        <div className="border border-light-subtle bg-light-subtle p-5 text-center my-5">
          <p className="text-dark fw-normal mb-2">{error}</p>
          <p className="text-secondary small fw-light mb-0">
            Verifica la connessione o torna alla pagina principale.
          </p>
        </div>
      )}

      {/* Dettagli prodotto */}
      {!loading && !error && product && (
        <div className="row g-5 align-items-center">
          {/* Colonna Sinistra: Immagine */}
          <div className="col-md-6">
            <div className="bg-light-subtle border border-light-subtle p-4 p-lg-5 text-center">
              <img
                src={product.image || "https://via.placeholder.com/500x500?text=LUMINA"}
                alt={product.name}
                className="img-fluid"
                style={{ maxHeight: "480px", objectFit: "contain" }}
              />
            </div>
          </div>

          {/* Colonna Destra: Dettagli Prodotto */}
          <div className="col-md-6 ps-md-5">
            {product.category && (
              <p
                className="fst-italic fw-light text-secondary fs-5 mb-2"
                style={{ letterSpacing: "0.03em" }}
              >
                {product.category.name}
              </p>
            )}

            <h1 className="display-5 fw-semibold text-dark mb-3 brand-title">
              {product.name}
            </h1>

            {product.price && (
              <p className="fs-4 fw-light text-dark mb-4">
                € {Number(product.price).toFixed(2)}
              </p>
            )}

            <hr className="border-light-subtle opacity-100 my-4" />

            <div className="mb-5">
              <h2
                className="small text-uppercase text-secondary fw-semibold mb-3"
                style={{ letterSpacing: "0.12em" }}
              >
                Dettagli del prodotto
              </h2>
              <p className="text-secondary fw-light fs-6" style={{ lineHeight: "1.8" }}>
                {product.description}
              </p>
            </div>

            <div className="d-flex flex-column align-items-end gap-3">
              <button
                type="button"
                className="btn btn-dark rounded-0 px-5 py-3 text-uppercase small fw-semibold"
                style={{ letterSpacing: "0.1em", minWidth: "260px" }}
              >
                Aggiungi al carrello
              </button>
          <Link to={`/update-product/${id}`} className="btn btn-dark rounded-0 px-5 py-3 text-uppercase small fw-semibold"
          style={{ letterSpacing: "0.1em", minWidth: "260px"  }}>Modifica il prodotto</Link>
         
          
          <DeleteProduct id={id} /> 
            </div>
          </div>
          

          </div>
        
      )}
    </section>
  );
}
   