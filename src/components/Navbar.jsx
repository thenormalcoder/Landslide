// import React from 'react'
// const Navbar = () => {
//   const handle=()=>{
//     console.log("hello")
//   }
//   return (
//     // <div className='relative'>
      
      
//     //   <video className="text-center  h-full  w-full" autoPlay={true} loop  muted>

//     //   <source
//     //     src="./bg-video1.mp4"
//     //     type="video/mp4" autoplay={true} loop  muted/>
        
//     // </video>
//     // </div>
//     <div className="relative h-screen">
//        <nav className="navbar flex  relative z-10 justify-around p-4 ">
//         <img src="https://thumbs.dreamstime.com/z/landslide-hazard-vector-warning-sign-isolated-white-background-242200129.jpg" alt="" width={90} height={90}className=' rounded-full' />
//         <ul className='flex text-white gap-4 text-2xl my-7 '>
//             <li className='hover:font-bold cursor-pointer hover:bg-slate-400 hover:rounded-2xl hover:h-8 hover:w-20 hover:text-center'>Home</li>
//             <li className='hover:font-bold cursor-pointer  hover:bg-slate-400 hover:rounded-2xl hover:h-8 hover:w-20 hover:text-center'>About</li>
//             <li className='hover:font-bold cursor-pointer  hover:bg-slate-400 hover:rounded-2xl hover:h-8 hover:w-24 hover:text-center'>Contact</li>
//         </ul>
//        </nav>
//     <video className="absolute top-0 left-0 h-full w-full object-cover" autoPlay loop muted>
//       <source src="./12527791_3840_2160_30fps.mp4" type="video/mp4"/>
//       {/* <iframe  src="https://www.youtube.com/embed/vVXE93EK9Oo" title="LARGEST and MASSIVE LANDSLIDES Caught On Camera" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen controls autoplay></iframe> */}
//     </video>
//     {/* ./bg-video1.mp4 */}
//     {/* Text content overlay */}
//     <div className="absolute z-10 flex top-56  left-60  h-full flex-col ">
//       <h1 className="text-white text-8xl font-bold my-2" id='element'>
//         Landslide | Warning System
//       </h1>
//       <h2 className='text-white text-6xl font-bold'>Prevent your house</h2>
//     </div>
//     <div className="absolute top-0 left-0 w-full h-full bg-black opacity-20 z-0"></div>
//     <div className="searchbar relative
//     top-72 left-10 cursor-text my-14">
   
    
    
   
//     </div>
//   </div>
  
   
   
//   )
// }

// export default Navbar
// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// const Navbar = () => {
//   const navigate = useNavigate(); // Hook to navigate to different routes
//   const [currentText, setCurrentText] = useState('Prevent your house');
//   const textOptions = [
//     'Prevent your house',
//     'Stay Safe',
//     'Monitor Landslides',
//     'Protect Your Family',
//     'Be Informed',
//   ];

//   useEffect(() => {
//     const intervalId = setInterval(() => {
//       setCurrentText((prevText) => {
//         const currentIndex = textOptions.indexOf(prevText);
//         const nextIndex = (currentIndex + 1) % textOptions.length;
//         return textOptions[nextIndex];
//       });
//     }, 3000); // Change text every 3 seconds

//     return () => clearInterval(intervalId); // Cleanup on unmount
//   }, [textOptions]);

//   const handleGetStarted = () => {
//     navigate('/main'); // Redirects to the Main page
//   };

//   return (
//     <div className="relative h-screen">
//       <nav className="navbar flex relative z-10 justify-around p-4 ">
//         <img
//           src="https://thumbs.dreamstime.com/z/landslide-hazard-vector-warning-sign-isolated-white-background-242200129.jpg"
//           alt=""
//           width={90}
//           height={90}
//           className="rounded-full"
//         />
//         <ul className="flex text-white gap-4 text-2xl my-7 ">
//           <li className="hover:font-bold cursor-pointer hover:bg-slate-400 hover:rounded-2xl hover:h-8 hover:w-20 hover:text-center">
//             Home
//           </li>
//           <li className="hover:font-bold cursor-pointer hover:bg-slate-400 hover:rounded-2xl hover:h-8 hover:w-20 hover:text-center">
//             About
//           </li>
//           <li className="hover:font-bold cursor-pointer hover:bg-slate-400 hover:rounded-2xl hover:h-8 hover:w-24 hover:text-center">
//             Contact
//           </li>
//         </ul>
//       </nav>
//       <video className="absolute top-0 left-0 h-full w-full object-cover" autoPlay loop muted>
//         <source src="./12527791_3840_2160_30fps.mp4" type="video/mp4" />
//       </video>

//       {/* Text content overlay */}

//       {/* <div className="absolute z-10 flex top-56 left-60 h-full flex-col">
//         <h1 className="text-white text-8xl font-bold my-2" id="element">
//           Landslide | Warning System
//         </h1>
//         <h2 className="text-white text-6xl font-bold">Prevent your house</h2>

//         {/* Get Started Button */}
        
//       {/* </div> */} 
//       <div className="absolute z-10 flex top-56 left-60 h-full flex-col">
//   <h1
//     className="text-white text-8xl font-bold my-2 fade-in-up"
//     id="element"
//   >
//     Landslide | Warning System
//   </h1>
//   <h2 className="text-white text-6xl font-bold fade-in-up">
//           {currentText} {/* Dynamically changing text here */}
//         </h2>

//   {/* Get Started Button */}
  
// </div>

//       <button
//           onClick={handleGetStarted}
//           className="bg-white relative z-10 text-red-600 font-bold py-3 px-3 rounded-lg text-4xl mt-10 hover:bg-red-600 hover:text-white transition-all top-72 left-64"
//         >
//           Get Started
//         </button>

//       <div className="absolute top-0 left-0 w-full h-full bg-black opacity-20 z-0"></div>
//     </div>
//   );
// };

// export default Navbar;
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaAngleDoubleRight } from "react-icons/fa";
import { IoHome } from "react-icons/io5";
import UseAnimations from "react-useanimations";
import activity from 'react-useanimations/lib/activity';

const Navbar = () => {
  const navigate = useNavigate(); // Hook to navigate to different routes
  const [currentText, setCurrentText] = useState('Prevent your house');
  const textOptions = [
    'Prevent your house',
    'Stay Safe',
    'Monitor Landslides',
    'Protect Your Family',
    'Be Informed',
  ];

  // Text cycling effect
  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentText((prevText) => {
        const currentIndex = textOptions.indexOf(prevText);
        const nextIndex = (currentIndex + 1) % textOptions.length;
        return textOptions[nextIndex];
      });
    }, 2000); // Change text every 3 seconds

    return () => clearInterval(intervalId); // Cleanup on unmount
  }, [textOptions]);

  // Handle Get Started button click to navigate to the main page
  const handleGetStarted = () => {
    navigate('/main');
  };
  const handlehome = () => {
    navigate('/home');
  };
  const handleblog = () => {
    navigate('/blog');
  };
  return (
    <div className="relative h-screen">
      <nav className="navbar flex relative z-10 justify-between p-4 ">
        <img
          src="https://static.vecteezy.com/system/resources/previews/032/323/520/non_2x/landslide-area-sign-clipart-flat-design-icon-isolated-on-transparent-background-3d-render-road-sign-and-traffic-sign-concept-png.png"
          alt=""
          width={110}
          height={50}
          className="rounded-full"
        />
        <ul className="flex text-white gap-4 text-2xl my-7 ">
          <li className=" cursor-pointer   flex justify-around" onClick={handlehome}>
             <IoHome className='size-14' />
          </li>
          <li className="cursor-pointer  text-white mx-2">
          <UseAnimations className='text-white font-bold bg-white rounded-lg my-1' animation={activity} size={45} onClick={handleblog}/>Blogs
          </li>
          {/* <li className="hover:font-bold cursor-pointer hover:bg-slate-400 hover:rounded-2xl hover:h-8 hover:w-24 hover:text-center">
            Contact
          </li> */}
        </ul>
      </nav>
      <video className="absolute top-0 left-0 h-full w-full object-cover" autoPlay loop muted>
        <source src="./12527791_3840_2160_30fps.mp4" type="video/mp4" />
      </video>

      {/* Text content overlay */}
      <div className="absolute z-10 flex top-56 left-60 h-full flex-col">
        <h1 className=" text-white text-8xl font-bold my-2 fade-in-up" id="element">
          Landslide | Warning System
        </h1>
        <h2 className="text-cyan-300 text-6xl font-bold fade-in-up my-4">
          {currentText} {/* Dynamically changing text here */}
        </h2>
      </div>

      {/* Get Started Button */}
      <button
        onClick={handleGetStarted}
        className="bg-white relative  flex z-10 text-red-600 font-bold p-4 rounded-full text-4xl mt-10 hover:bg-cyan-300 hover:text-white transition-all top-72 left-3/4"
      >
        Get Started <FaAngleDoubleRight className='text-center size-12'/>
      </button>

      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-20 z-0"></div>
    </div>
  );
};

export default Navbar;
