
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";


export default function Home() {
  return ( 

   
      
    <div className=" flex flex-col  scroll-smooth">
       <Header/> 
       <br/>
       <br/>

       <main className=" flex flex-col items-center px-10 gap-20 py-20">
        
        
        <section id="projects" className="w-full max-w-4xl pt-10">
          <h2 className="text-5xl font-bold mb-6 text-amber-100">Projects</h2>
          <div className="bg-blue-950/40 p-6 rounded-2xl border border-blue-900/50">
            <a  className="font-extrabold text-xl  text-blue-50"> 1. Flappy Bird Game Clone </a>
            <p className="text-xl text-blue-50">


               <br/> 
Tech Stack: HTML5, CSS3, JavaScript

              <br/>
              <br/>
              Git repository:
              <a href=" https://github.com/adikushwah06-create/Flappy-Bird.git" className="   text-blue-400    hover:text-purple-600" > https://github.com/adikushwah06-create/Flappy-Bird.git </a>

               <br/> <br/>
Description:
A fully interactive, browser-based 2D game clone featuring dynamic collision detection, real-time physics simulation (gravity and velocity modeling), and state-driven score tracking. Built using clean event listeners to handle responsive player inputs.<br/>

    <br/>
    <br/>
            </p>

            <a className="font-extrabold text-xl  text-blue-50"> 2. The Excuse Generator (Hackathon Project) </a>
            <p className="text-xl text-blue-50"> 

           <br/>
           Tech Stack: HTML5, CSS3, JavaScript
 <br/>
 <br/>
     Git repository:
     <a href="https://github.com/ak5617-prog/Excusecraft.git" className="  text-blue-400    hover:text-purple-600" > https://github.com/ak5617-prog/Excusecraft.git </a>
     
    <br/>
    <br/>
    Description:
    Built during a hackathon, this app helps you find the perfect excuse for any situation. You just pick a main category, and the app instantly filters down a list of options to match exactly what you need.






            </p>
          </div>
        </section>

        
        <section id="skills" className="w-full max-w-4xl pt-10">
          <h2 className="text-5xl font-bold mb-6 text-amber-100">Skills</h2>
          <div className="bg-blue-950/40 backdrop-blur-md p-6 rounded-2xl border  border-blue-900/50 shadow-2xl ">

            <a  className="font-extrabold text-xl  text-blue-50">Frontend Development:  </a>
            <br/>
            <br/>
            <p className="text-xl text-blue-50"> HTML5, CSS3, JavaScript, Next.js, Tailwind CSS </p>

              <br/>
              <br/>
      <a  className="font-extrabold text-xl  text-blue-50"> Programming Languages:  </a>
    <br/>
    <br/>
    <p className="text-xl text-blue-50"> C++,C </p>
<br/>
<br/>
    <a  className="font-extrabold text-xl  text-blue-50"> Developer Tools & Workflow:</a> 
    <br/>
    <br/>
       <p className="text-xl text-blue-50">Git, GitHub, Vercel (for deployments) </p>
 </div>
        </section>
      </main>

      <Footer/>
       
        </div>

       
      
  );
}
