import React from 'react'
import {FcLike,FcLikePlaceholder} from "react-icons/fc"
import { toast } from 'react-toastify';
export default function Card(props) {
  let courses=props.courses;
  let likedcourses=props.likedcourses;
  let SetLikedcourses=props.SetLikedcourses;
  
  function clickhandler(){
    //logic
    if(likedcourses.includes(courses.id)){
      SetLikedcourses((prev)=>prev.filter((cid)=>(cid!==courses.id)));
      toast.warning("liked Remove");
    }
    else{
      if(likedcourses.length===0){
        SetLikedcourses([courses.id]);
      }else{
        SetLikedcourses((prev)=>[...prev,courses.id]);
      }
      toast.success("Liked successfully")
    }
  }
  return (
    <div className='w-[300px] bg-bgDark bg-opacity-80 rounded-md overflow-hidden'>
      <div className='relative'>
        <img src={courses.image.url}/>
        <div className='w-[40px] h-[40px] bg-white rounded-full absolute right-2 bottom-[-12px]
            grid place-items-center'>
            <button onClick={clickhandler}>
        
                {
                        likedcourses.includes(courses.id) ? 
                        (<FcLike fontSize="1.75rem" />)
                        :(<FcLikePlaceholder fontSize="1.75rem" />)
                    }
               
            </button>
        </div>
        </div>
        <div className='p-4'> 
            <p className="text-white font-semibold text-lg leading-6">{courses.title}</p>
            <p className='mt-2 text-white'>
              
                       {
                        courses.description.length >100 ? 
                        (courses.description.substr(0,100)) + "..." :
                        (courses.description)
                    }

          
              
              </p>
        </div>
      </div>
    
  )
}
