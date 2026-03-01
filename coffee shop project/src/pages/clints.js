import rev_img1 from "../components/data/assets/re1.png"
import rev_img2 from "../components/data/assets/re2.png"
import rev_img3 from "../components/data/assets/re3.png"

function Clints() {

   
    return (
    
<div className="menu">
          <h1 className="pre">Reviews</h1>	
          <div className="reviews">
   
           <div className="review">
      
             <img src={rev_img1} />
    <h1 className="pr">Reviews</h1>	
   <p>
     Cuneiform is one of the oldest surviving forms of writing.
   
   </p>
          </div>
          <div className="review">
           <img  src={rev_img2} />
           <h1 className="pr">Reviews</h1>	
          <p>
      Cuneiform is one of the oldest surviving forms of writing. 
     
   </p>
          </div>
          <div className="review">
           <img src={rev_img3} />
            <h1 className="pr">Reviews</h1>	
   <p>
     Cuneiform is one of the oldest surviving forms of writing. 
     
   </p>
   
          </div>
   
   
   
          </div>
			
          </div>
      
		
        
     
      );
    
    }
  export default Clints;