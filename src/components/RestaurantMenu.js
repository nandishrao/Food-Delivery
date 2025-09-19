import { useParams } from "react-router-dom";
import useRestuarantMenu from "../utils/useRestaurantMenu";
import ResAccordian from "./ResAccordian";
import { useState } from "react";

const RestaurantMenu = () => {
  const [showIndex, setshowIndex] = useState(null);
  const { resid } = useParams();
  const restinfo = useRestuarantMenu(resid);
  //console.log(restinfo)

  if (restinfo === null) return console.log("yes this shit is empty");

  const { itemCards } =
    restinfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[4]?.card
      ?.card;
  // console.log(restinfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards)

  const categories =
    restinfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
      (c) =>
        c.card?.card?.["@type"] ==
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
    );
  console.log(categories);
  const { text } = restinfo.cards[0].card.card;
  //console.log(restinfo)
  const { cuisines, costForTwoMessage } = restinfo.cards[2].card.card.info;

  return (
    <div className="text-center">
      <h1 className="px-4 text-4xl font-bold m-3">{text}</h1>
      <p className="px-4 text-xl font-bold m-3">
        {cuisines}-{costForTwoMessage}
      </p>
      {categories.map((category, index) => (
        <ResAccordian
          key={category.card.card.categoryId}
          data={category?.card.card}
          showitems={index == showIndex ? true : false}
          setshowIndex={() => setshowIndex(index)}
        />
      ))}
    </div>
  );
};

export default RestaurantMenu;
