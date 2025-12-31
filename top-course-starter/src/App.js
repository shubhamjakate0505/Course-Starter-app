import React, { useEffect, useState } from "react";
import Navbar from "./Componets/Navbar";
import Filter from "./Componets/Filter";
import Cards from "./Componets/Cards";
import { apiUrl,filterData } from "./data";
import {toast} from "react-toastify";
import Spinners from "./Componets/Spinners";




const App = () => {

  const [courses,Setcourses]=useState(null);
  const [loading,SetLoading]=useState(true);
  const [Category,SetCategory]=useState(filterData[0].title)

  async function fetchdata() {
    SetLoading(true)
    try {
      let response=await fetch(apiUrl);
      let output=await response.json();
      Setcourses(output.data);
      
    } catch (error) {
      toast.err('something went Worng'); 
    }
    SetLoading(false);
  }
  useEffect(()=>{
      fetchdata();  
  },[])
    
  return (
    <div className="min-h-Screen flex flex-col bg-bgDark2">
      <div>
             <Navbar/>
      </div>
      <div className="bg-bgDark2">
         <div>
              <Filter filterData={filterData} Category={Category} SetCategory={SetCategory} />
      </div>
      <div className="w-11/12 max-w-[1200px] 
        mx-auto flex flex-wrap justify-center items-center min-h-[50vh]">
         {
          loading ? (<Spinners/>):(<Cards courses={courses} Category={Category}/>)
         }
      </div>
    
      </div>

     
    </div>
  )
};

export default App;
