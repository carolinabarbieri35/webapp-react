export default function AppFooter() {
  return (
    <footer className="p-4 text-center">
     <p className="navbar-brand small fw-semibold text-dark m-0 brand-title">LUMINA{" "}
       <span className="fw-light fst-italic fs-8 text-secondary">beauty </span>
       <span className="small" style= {{fontSize: "0.75rem"}}> -copy {new Date().getFullYear()}</span>
       </p>
    </footer>
  );
}