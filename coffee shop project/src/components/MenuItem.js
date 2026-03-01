import React from "react";
import { Link } from "react-router-dom";

function Products({ img, title, newPrice , category }) {
  return (
    <div className="menuItem">
      <Link to={'/category'}><div style={{ backgroundImage: `url(${img})` }}> </div>
      </Link>
      <h1> {title} </h1>
     <div>
      <p className="price"> ${ newPrice} </p>
     
      <button className="detail"> Buy </button>
      </div>
    </div>

    
  );
}

export default Products;
