import { useDispatch } from "react-redux";
import { IMG_CDN_URL } from "../utils/constants";
import { addItem } from "../utils/cartSlice";

const FoodList = ({ items }) => {
  const dispatch =  useDispatch();
const handleAddItem = (item) =>{
  //dispatch an action 
  dispatch(addItem(item))
}
  return (
    <div>
      {items.map((item) => (
        <div
          key={item.card.info.id}
          className="p-5 m-2  border-grey-100 border-b-2 text-left flex justify-between"
        >
         
      <div className="w-9/12">
        <div className="py-3">
        <span className="text-black font-semibold  text-l py-2">{item.card.info.name} - </span>
        <span className="ml-4 font-medium">{item.card.info.price ? item.card.info.price/100 : item.card.info.defaultPrice /100 }₹</span>
        </div>
        <p className="text-s  text-gray mt-2">{item.card.info.description}</p>
      </div>



         <div className="w-3/12 p-4 ">
          <div className="absolute">
          <button className="bg-black text-white p-3 font-medium my-39 mx-17 rounded-lg shadow-lg"
          onClick={()=>handleAddItem(item)}
          >Add +</button>
            </div>
              <img className="w-full h-45 rounded-lg"
          src={IMG_CDN_URL + item.card.info.imageId}/>
          </div>
      </div>
      ))}
    </div>
  );
};

export default FoodList;