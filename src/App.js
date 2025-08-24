import About from "./Components/About";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Project from "./Components/Project";
import Contact
 from "./Components/Contact";
import appCss from "./Styles/Styles.css"
import {BrowserRouter,Routes,Link,Route} from "react-router-dom"
const app=()=>{
  return(
    <div>

      <BrowserRouter>
      <Link to="/Aboutus" style={{color:"red", fontSize:"50px", margin:"30px", display:"flex", borderRadius:"20px"}}>About</Link>
      <Link to="/Project" style={{color:"red", fontSize:"50px", margin:"30px", display:"flex", borderRadius:"20px"}}>My Project</Link>
      <Routes>
        <Route path="/project" element = {<Project/>}/>
        <Route path="/Aboutus" element = {<About/>}/>

    
      </Routes>
      </BrowserRouter>
      <Header/>
      {/* <About name="David" language = "React"/>
      <About name="Peter" language = "Angular"/>
      <About name="John" language = "Vue"/> */}
      {/* <Project/> */}
      <Contact/>
      <Footer/>
      <h1>
        Hello my name is David
      </h1>
      <p>
        Welcome to my portfolio
      </p>
    </div>
  )
}

export default app;