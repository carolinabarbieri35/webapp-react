import { Link, NavLink, useLocation } from "react-router";

export default function AppHeader() {
  const location = useLocation();
  const productId = localStorage.getItem("lastProductId") || "1";

const navLinks = [{
 label : 'HomePage',
 path : '/',
},
 {
  label : 'Product',
  path : `/product/${productId}`,
 },
 {
  label : 'Cart',
  path : '/cart',
 },
 {
  label : 'New Product',
  path : '/new-product'
 },
];


  return (
    <header className="sticky-top bg-white border-bottom border-light-subtle">
     <nav className="navbar navbar-expand-md py-3">
      <div className="container">
       <Link to = '/' className="navbar-brand fs-3 fw-semibold text-dark m-0 brand-title">LUMINA{" "}
       <span className="fw-light fst-italic fs-5 text-secondary">beauty</span>
       </Link>
       <button 
       className="navbar-toggler border-0 shadow-none"
       type ="button"
       data-bs-toggle="collapse"
       data-bs-target= "#mainNavbar"
       aria-controls="mainNavbar"
       aria-expanded="false"
       aria-label="Toggle navigation"
       >
        <span className="navbar-toggler-icon"></span>
       </button>
       <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
     <ul className="navbar-nav gap-md-4 text-center mt-3 mt-md-0">
      {navLinks.map((item) => (
       <li key={item.label} className="nav-item">
        <NavLink
        to={item.path}
        className={({isActive}) => {
          const isProductRoute = item.label === "Product" && location.pathname.startsWith("/product/");
          const activeState = isActive || isProductRoute;
         return `nav-link text-uppercase small fw-medium tracking-wide ${activeState ? "active text-dark fw-semibold" : "text-secondary"
        }`
}}
>
 {item.label}
 </NavLink>
 </li>
 ))}
 </ul>
 </div>
 </div>
 </nav>
 </header>
 );
}


      
     