import FoodList from "./FoodList"

const ResAccordian =({data , showitems , setshowIndex})=>{
   const handleclick =()=>{
    setshowIndex();
   }
        return <div>

            {/*header*/}
            <div className="bg-gray-100 w-6/12 mx-auto my-4 p-4 shadow-lg cursor-pointer">
               <div className="flex justify-between " onClick={handleclick}>
                 <span className="font-bold text-xl">
                    {data.title} ({data.itemCards.length})
                    </span>
                <span>⬇️</span>
               </div>
            
            {showitems && <FoodList items={data.itemCards} />}
            </div>
        </div>
}
 export default ResAccordian