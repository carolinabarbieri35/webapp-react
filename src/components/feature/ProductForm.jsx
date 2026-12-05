import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { backendApi } from "../../libs/vars";

export default function ProductForm({updateId}) {
 const navigate =  useNavigate()
 const [fields, setFields] = useState({
  name : '',
  description: '',
  price : '',
  images: null,
  isActive : true,
  categoryId : 0,
 })
 
 const [category, setCategory] = useState([])
 
 useEffect(() => {
 async function fetchCategory() {
  const response = await fetch(`${backendApi}category`);
  const data  = await response.json();
 
  setCategory(data);

  if(updateId) {
   const response = await fetch(`${backendApi}product/${updateId}`);
   const data = await response.json();
   setFields({
    name : data.name,
    description : data.description,
    price: data.price,
    images : data.images,
    isActive : data.isActive,
    categoryId : data.category.id,
   });
  } else {
   setFields (actual => ({...actual, categoryId:data[0].id}));
  }
 }


 fetchCategory()
 }, [updateId]);
 
 async function handleSubmit(e) {
 e.preventDefault();


 const callURL = updateId
 ? `${backendApi}product/${updateId}`
 : `${backendApi}product`;

 const method = updateId ? 'PATCH' : 'POST';


 // fetch
 const response = await fetch(callURL, {
 method, 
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
       type="file"
       className="form-control"
       accept="images/*"
       onChange={(e) =>
        setFields(actual => ({...actual, images: e.target.files[0],
         
        }))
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
  )

}


