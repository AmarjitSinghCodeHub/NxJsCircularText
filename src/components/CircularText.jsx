'use client';
import React, { useEffect } from 'react'

const CircularText = () => {

    const splitText=()=>{
        
        const letterList =document.querySelector(".text-container").textContent.split('');
        document.querySelector(".text-container").textContent='';
        
       // console.log(letterList);

     
       letterList.forEach((c,i)=>{

            const spLetter=document.createElement("span");
            spLetter.textContent=c;
            spLetter.className="sp-letter";
            spLetter.style.transform=`translateX(${-140}px) rotate(${(360/letterList.length)*i}deg)`;
        spLetter.style.transition=`transform 2s`;
            //spLetter.classList.add("sp-letter");
            document.querySelector(".text-container").appendChild(spLetter);
            i++;


       });

    }

    useEffect(()=>{
        splitText();
    },[])

  return (
    <>
       <div className='text-container'>
      -Website-Web
       </div>
    </>
  )
}

export default CircularText