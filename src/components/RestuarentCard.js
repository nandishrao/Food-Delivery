import React from "react";
import { IMG_CDN_URL } from "../utils/constants";
const RestaurantCard = ({ resData }) => {
  const {
    name,
    cloudinaryImageId,
    cuisines,
    avgRating,
    sla,
    id,
    areaName,
  } = resData.info;


  return (
    <div className="m-4 p-3 w-62 bg-gray-100 rounded-lg items-center hover:bg-gray-200  ">
      <img className="mb-4 rounded-lg " src={IMG_CDN_URL + cloudinaryImageId}/>
      <div className="py-2">
        <h3  className="font-bold mb-4">{name}</h3>
        <p className="res-info">{cuisines?.join(", ")}</p>
        <p className="res-info"> ⭐ {avgRating} • {sla?.slaString}</p>
        <p className="res-info">{id}</p>
        <p className="res-info">{areaName}</p>
      </div>
    </div>
  );
};

 export const withPromotedlabel = (RestaurantCard)=>{
  return (props)=>{
    return(
      <div>
        <label className=" absolute bg-black text-white m-2 p-2 rounded-lg"> Promoted </label>
        <RestaurantCard {...props}/>
      </div>
    )
  }
}

export default RestaurantCard;
