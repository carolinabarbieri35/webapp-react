import { useEffect } from "react"
import { useState } from "react"
import { backendApi } from "../libs/vars";
import { useNavigate } from "react-router";

export default function NewProductPage() {
 const navigate =  useNavigate()
 const [fields, setFields] = useState({
  name : '',
  description: '',
  price : '',
  images: '',
  isActive : true,
  categoryId : 0,
 })

 const [category, setCategory] = useState([])

useEffect(() => {
 async function fetchCategory() {
  const response = await fetch(`${backendApi}category`);
  const data  = await response.json();

  setCategory(data);
 }
 fetchCategory()
}, []);

async function handleSubmit(e) {
 e.preventDefault()

const response = await fetch(`${backendApi}product`, {
 method : 'POST',
 body : JSON.stringify(fields),
 headers :{
  // tipo di content che viaggia dal nostro browser al server
  'Content-Type' : 'application/json' 
 }
});
// navigate ci porta sulla pagina appena creata
const data = await response.json();
navigate(`/product/${data.id}`)

}


  return (
    <section>
     <h1>post new product</h1>

     <form onSubmit={handleSubmit}  >

      {/* name */}
      <div className="mb-3">
       <label htmlFor="name" className="form-label">Nome del prodotto</label>
       <input 
       id="name"
       type="text"
       className="form-control"
       value= {fields.name}
       onChange={e =>
        setFields(actual => ({...actual, name: e.target.value}))
       }
        />
      </div>

      {/* Description */}

     <div className="mb-3">
       <label htmlFor="description" className="form-label">Descrizione</label>
       <textarea 
       id="description"
       type="text"
       className="form-control"
       value= {fields.description}
       onChange={e =>
        setFields(actual => ({...actual, description: e.target.value}))
       }
        />
      </div>

      {/* price */}

      <div className="mb-3">
       <label htmlFor="price" className="form-label">Prezzo €</label>
       <input 
       id="price"
       type="number"
       step = "0.01"
       min="0"
       className="form-control"
       value= {fields.price}
       onChange={e =>
        setFields(actual => ({...actual, price: e.target.value}))
       }
        />
      </div>

      {/* images */}
      <div className="mb-3">
       <label htmlFor="images" className="form-label">Immagine</label>
       <input 
       id="images"
       type="url"
       className="form-control"
       placeholder="https://esempio.com/foto.jpeg"
       value= {fields.images}
       onChange={e =>
        setFields(actual => ({...actual, images: e.target.value}))
       }
        />
      </div>

      {/* check per rendere il prodotto pubblico */}
      <div className="mb-3">
       <div className="form-check">
        <input 
        type="checkbox"
        id="active"
        className="form-check-input"
        checked ={fields.isActive}
        onChange={e => setFields(actual =>({...actual, isActive: e.target.checked}))
       } 
         />
         <label htmlFor="active">Rendi il prodotto pubblico</label>
       </div>
      </div>

      {/* category */}
      <div className="mb-3">
       <label htmlFor="category" className="form-label">Categoria del prodotto</label>
       <select 
       id="category"
       className="form-select"
       value={fields.categoryId}
       onChange={e => setFields(actual => ({...actual, categoryId: Number(e.target.value)}))}>
        <option value={0} disabled>Seleziona una categoria</option>
        {category.map(cat =>(
         <option key={cat.id} value={cat.id}>{cat.name}</option>
        ))}
       </select>
      </div>

      {/* submit button */}
      <button type="submit" className="btn btn-info">Crea nuovo prodotto
      </button>



     </form>
    </section>
  )
}