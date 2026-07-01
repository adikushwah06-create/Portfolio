import React from "react";

export default function Header() {
  return (
    
    <div className="w-full flex flex-row  pt-10 relative pl-5  ">
      
     
     <div className=" flex flex-col justify-right"> 

      <div className="bg-[url('/meow.jpeg')] w-64 h-64 bg-cover bg-center rounded-full border-2 border-blue-950 shadow-xl pl-5 ">
        
      </div>

      

       <div className=" text-6xl text-shadow-white font-medium pl-20 pt-5  text-shadow-2xs"> 👋 Hi, im  </div>

       <div className="text-8xl text-amber-100 text-shadow-black font-bold pl-45 pt-5 text-shadow-2xs"> 
        <h1 className=""> ADITI </h1>
      </div>

      </div>
      

      <div className="flex flex-col jutify-left relative "> 
      <div className=" text-shadow-amber-50 text-4xl font-bold text-amber-100  pt-6 pl-20 "> About Me <br/>

       <div > 


    <p  className="text-blue-50 font-normal text-xl  pt-5 "> I am a Computer Science student at SRM institute of Science and Technology. 
        I enjoy problem solving, web development and building projects that help  me grow as a developer. 

        </p>
      </div>
    
    
    <br/>
    </div>
     <a className=" pl-40 pt-6 " href="#projects">
    <button className="bg-white/10 backdrop-blur-md text-amber-50 rounded-3xl font-bold text-4xl w-60 h-25 border border-white/20 hover:text-blue-950/40 hover:bg-white/20 cursor-pointer transition-all duration-200 hover:animate-bounce shadow-lg "> Projects </button>

    
      </a>

      <a className=" pl-140 pt-3 " href="#skills">
    <button className="bg-white/10 backdrop-blur-md text-amber-50 rounded-3xl font-bold text-4xl w-60 h-25 border border-white/20 hover:text-blue-950/40 hover:bg-white/20 cursor-pointer transition-all duration-200 hover:animate-bounce shadow-lg"> Skills  </button>

    
      </a>

      <a className=" pl-60  " href="#contact">
    <button className="  bg-white/10 backdrop-blur-md text-amber-50 rounded-3xl font-bold text-4xl w-60 h-25 border border-white/20 hover:text-blue-950/40 hover:bg-white/20 cursor-pointer transition-all duration-200 hover:animate-bounce shadow-lg "> Contact </button>

    
      </a>



      
    </div>
    </div>
  );
}