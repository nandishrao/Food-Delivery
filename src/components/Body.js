import RestaurantCard ,{ withPromotedlabel } from "./RestuarentCard";
import { useState, useEffect, useContext } from "react";
import { api } from "../utils/constants";
import { Link } from "react-router-dom"
import useonlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";

const Body = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const[filteredRestuarant, setfilteredRestuarant]=useState([])
  const [Searchtext, setSearchtext]=useState("");
  const PromotedRestuarant = withPromotedlabel(RestaurantCard)

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch(api);
      const json = await response.json();

      const cards = json?.data?.cards || [];

      const restaurants = cards
        .map((c) => c.card?.card)
        .filter(
          (card) =>
            card &&
            card["@type"] ===
              "type.googleapis.com/swiggy.presentation.food.v2.Restaurant"
        );

      setListOfRestaurants(restaurants);
      setfilteredRestuarant(restaurants)
    } catch (error) {
      console.error("Error fetching restaurants:", error);
    }
   
  };
 const onlineStatus = useonlineStatus()
   console.log(listOfRestaurants)
 if(onlineStatus === false ) return <h1>Looks like your offline please check your internet  connection

 </h1>

const {setuserName , logggedInuser}=useContext(UserContext)

  return (
    <div className="body">
      <div className="p-4 ">
         <div className="">
         <input className=" border border-black"type="text" placeholder="search" value={Searchtext} onChange={(e)=>{
          setSearchtext(e.target.value)
          
         }}/>
         <button className="bg-green-100 m-4 px-4 rounded-lg py-2  font-bold cursor-pointer"
         onClick={()=>{
          
       const searchedres=listOfRestaurants.filter((res)=>res.info.name.toLowerCase().includes(Searchtext.toLowerCase()))
       console.log(searchedres)
       setfilteredRestuarant(searchedres)
         }}>search</button>
        
           <button
          className="bg-green-100 p-2 text-2l font-bold rounded-lg m-5"
          onClick={() => {
            const filtered = listOfRestaurants.filter((res) => res.info?.avgRating >= 4.6
            );
            setfilteredRestuarant(filtered);
          }}
        >
          Top Rated Button
        </button>
        <label className="font-medium p-3 text-lg">User name :</label>
        <input className="border border-black rounded-2xl p-2" value={logggedInuser}onChange={(e)=>setuserName(e.target.value)}/>
       
      
      </div>
      
      </div>
      <div className="flex wrap">
        {listOfRestaurants.length === 0 ? (
          <p>Loading...</p>
        ) : (
          filteredRestuarant.map((restaurant) => (
            <Link to={"/restaurants/" + restaurant.info.id}  key={restaurant.info.id}>
              {
                restaurant.info.promoted ? <PromotedRestuarant resData={restaurant}/> : <RestaurantCard resData={restaurant}/>
              }
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default Body;