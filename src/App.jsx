 import React, { useState } from 'react'
 
 const App = () => {
   const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')
  const [text, setText] = useState([])
  
   const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...text]
    copyTask.push({title,detail})
    setText(copyTask);
    console.log(text);
    

    setTitle('')
    setDetail('')
   }

   const clearData=(idx)=>{
    const copyTask = [...text]
    copyTask.splice(idx,1)

     setText(copyTask)    
   }
   
   
   
      
     

   return (
     <div className='h-screen lg:flex w-full bg-black text-white'>
       <form 
        
            className='flex p-10  lg:w-1/2 items-center  flex-col gap-5  '>
        <h1 className='text-4xl font-bold'>Add notes</h1>
        
         <input
        className=' px-2 w-full font-medium outline-none py-5 border-3 rounded-2xl'
         type="text" 
          placeholder='Enter your task'
          value={title}
             onChange={(e)=>{
              setTitle(e.target.value)
             }}
          />
         <textarea
          className= ' px-10 h-40 font-medium py-5 outline-none w-full border-3 rounded-2xl'
         type="text"
         placeholder='Enter your detail'
          value={detail}
          onChange={(e)=>{
          setDetail(e.target.value)
          }}
            
          />

          <button 
          onClick={(e)=>{
            submitHandler(e);
            
       }} 
          className='bg-white w-full font-medium outline-none active:scale-95 active:bg-gray-400 text-black px-5 py-2 rounded-2xl'>AddNotes</button>
      
       
        </form>
          <div className='  bg-gray-900 lg:w-1/2   p-10 lg:border-l-2'>
          <h1 className='text-4xl font-bold'>Recent notes</h1>
           
           <div className='flex flex-wrap items-start justify-start gap-5 mt-5 overflow-auto h-[90%]:'>
             {text.map(function(elem,idx){
             
                return  <div key={idx} className=' flex flex-col justify-between w-52 h-40 bg-cover bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")] rounded-2xl text-black '>
                <div>
                 <h3 className='leading-tight font-medium text-xl py-5 px-15  '>{elem.title}</h3>
                  <p className='mt-2 px-4 py-1  leading-tight font-medium text-gray-500'>{elem.detail}</p>
               
                </div>
                <button onClick={()=>{
                   clearData(idx)
                }}className='w-1/2 left-24 active:scale-95  relative  bg-blue-200 rounded-full'>Clear node</button>
                  </div>
             })}
           </div>
           
            </div>
     </div>
   )

 }
 
 export default App
 