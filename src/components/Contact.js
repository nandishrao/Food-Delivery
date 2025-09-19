const Nothing=()=>{
    return (
        <div>
            <h1 className="font-bold flex justify-center text-2xl">
                This is a conatct page
            </h1>
            <form className="flex justify-center m-5">
                <input type ="text" className="border border-black m-4 p-4" placeholder="Enter your name"/>
               <input type="text" className="border border-black m-4 p-4" placeholder="Enter your Ph number"/>
               <button className="bg-black text-white px-4 py-2 text-2l font-bold rounded-lg">submit
               </button>
            </form>
        </div>
    )
}
export default Nothing;