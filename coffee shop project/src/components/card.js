

const Card = ({ img, title, newPrice }) => {
  return (
    <>
      <section className="card">
        <img src={img} alt={title} className="card-img" />
        <div className="card-details">
       
         
          <section className="card-price">
            <div className="price">
              {newPrice}
          
            </div>
        
          </section>
         
        </div>
      </section>
    </>
  );
};

export default Card;