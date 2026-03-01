import Button from "../button";
import "./Recommended.css";
const Recommended = ({ handleClick ,productfilter }) => {
  return (
    <>
      <div>
        <h2 className="recommended-title">menu</h2>
        <div className="recommended-flex">
          <Button className="all" onClickHandler={handleClick} value="" title="All "/>
          <Button onClickHandler={handleClick} value="coffee" title={"coffee"} />
          <Button onClickHandler={handleClick} value="breakfast" title="breakfast" />
         <Button onClickHandler={handleClick} value="drinks" title="drinks" />
         <Button onClickHandler={handleClick} value="desert" title="desert" />
          
        </div>
      </div>
    </>
  );
};

export default Recommended;
