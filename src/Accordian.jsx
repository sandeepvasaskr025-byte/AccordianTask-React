import React, { useState } from 'react'

const Accordian = ({item}) => {
    const [openIndex,setOpenIndex] = useState(null);

    const handleToggle = (index)=>{
        setOpenIndex(openIndex == index ? null : index);
        console.log(openIndex == index ? null : index);
    }
  return (
    <div className='accordion'>
        {item.map((items,index)=>{
            return <div className='accordion-item' key={index}>
                <button className='accordion-title' 
                onClick={()=>handleToggle(index)} >{items.title}</button>
                {
                    openIndex === index &&
                <div className='accordion-content'> {items.content}</div>}
            </div>
            
        })}
    </div>
  )
}

export default Accordian