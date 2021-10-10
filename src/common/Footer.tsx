import React from "react";
import { Link } from "react-router-dom";

interface IFooterProps {

}

const Footer:React.FC<IFooterProps> = (props) => {
    
    return (<footer className="fixed-bottom mt-auto py-0 bg-dark text-secondary small">
        <div className="container fluid d-flex justify-content-around w-100">

      <div className="col-6 text-start">©Martin Moesby</div>
      <div className="col-6 text-end">
        <Link to="/" className="btn btn-link btn-sm text-white small">Rules</Link>
        <Link to="/privacy" className="btn btn-link btn-sm text-white small">Privacy</Link>
        <Link to="/contact" className="btn btn-link btn-sm text-white small">Contact</Link>
        <Link to="/about" className="btn btn-link btn-sm text-white small">About</Link>
      </div>
          
    </div>
  </footer>
);
}

export default Footer;