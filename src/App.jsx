import React, { useState } from 'react';
import './App.css'

const App = () => {
  const [Screen, setScreen] = useState(false);

  const Modal = () =>{
    setScreen(true);
  }
  const Close = () => {
    setScreen(false)
  }
              
        
  return (



    <div>

        <button className='bg-gray-600 rounded-2xl px-5 py-1 m-10  ' onClick={Modal}>Modal</button>

        <show className={`${ Screen == true ? 'block' : 'hidden'}`}>
          <blur className='fixed right-0 left-0 bottom-0 top-0 bg-gray-500'></blur>
          <showdata className= ' fixed w-[30rem] bg-white ml-[30%] mt-[20%] px-4 py-1 rounded-2xl' >
            <div className="title text-2xl font-black">Standard Modal</div>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia repellendus, accusamus unde sapiente non recusandae facilis. Officia nemo est illum quisquam odit? Dignissimos neque minus temporibus placeat, nam deleniti at.</p>
            <button className='bg-red-500 rounded-2xl mt-2 hover:bg-red-800 hover:text-white px-5 py-1 font-black'  onClick={Close}>Accept</button>
          </showdata>
        </show>
        
        
    </div>
  );
};

export default App;