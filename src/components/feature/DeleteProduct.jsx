import { useNavigate } from "react-router";
import { backendApi } from "../../libs/vars";

export default function DeleteProduct({ id }) {
const navigate = useNavigate();
async  function handleDelete(e){
  e.preventDefault();

  
  const hasAccepted = confirm('Are you sure you want to delete this product?');
  
  if(!hasAccepted) return;
  
  console.log('delete the product', id);
  const response = await fetch (`${backendApi}product/${id}`, {
   method : 'DELETE'
  })

  if(!response.ok) {

  }
  navigate('/product')
  
 }
  return (
    <form onSubmit={handleDelete}>
      <div className="d-grid gap-3 d-sm-flex justify-content-end">
    <button
    type="submit"
    className="btn btn-dark rounded-0 px-5 py-3 text-uppercase small fw-semibold"
    style={{ letterSpacing: "0.1em" }}
    >Cancella il prodotto</button>
   </div>
    </form>
  )
}