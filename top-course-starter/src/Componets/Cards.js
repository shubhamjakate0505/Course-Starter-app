import React, { useState } from 'react'
import Card from './Card';

export default function Cards(props) {
    let courses=props.courses;
    let Category=props.Category;
    const [likedcourses,SetLikedcourses]=useState([])

    //it return you a list of all courses received from the api response
    const getAllCourse=()=>{
      if(Category==="All"){
          let allCourses=[];
        Object.values(courses).forEach(array=>{
            array.forEach(coursesData=>{
                allCourses.push(coursesData);
            })
        })
        return allCourses;   
      }else{
        //specific Category
        return courses[Category];
      }
        
     }
    
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-4">
    {
        getAllCourse().map((courses)=>(
            <Card key={courses.id} courses={courses} likedcourses={likedcourses} SetLikedcourses={SetLikedcourses}/>
  ))  
    }
    </div>
  )
}
