import { Link } from "react-router"


export default function NotFoud() {

  return (
    <section className="text-center container">
     <h1 className="my-3"> 404- Page Not Found</h1>
     <p>Are you sure what you are looking for is on this site?</p>
     <Link to='/'>Back to home</Link>
    </section>
  )
}