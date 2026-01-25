import logo from './logo.svg';
import './App.css';
import Nevbar   from './components/Nevbar';
import TextForm from './components/Textform';
import About from './components/About'; 
import { useState } from 'react';
import {
  BrowserRouter as Router,
  Switch,
  Route
} from "react-router-dom";


function App() {
  const [mode,setmode]=useState("light");
    const changemode=()=>{
        if(mode==="light"){
            setmode("dark");
            document.body.style.backgroundColor='#2f3031';
            document.body.style.color='white';  
        }
        else{
            setmode("light");
            document.body.style.backgroundColor='white';
            document.body.style.color='black';
        }
            
        }
        
  return (
   <>
   <Router>
      <Nevbar title="TextUtills" about="About Us" mode={mode} darkmode={changemode}/>

      <Switch>
          <Route path="/about">
            <div className="container my-5">
             <About />
            </div>
          </Route>
          <Route path="/">
            <div className="container my-5">
              <TextForm  title="Enter Text To Analyze"/>
            </div>
          </Route>
        </Switch>
    </Router>









    
    {/* <div className="container my-5">
      <TextForm  title="Enter Text To Analyze"/>
    </div>
    <div className="container my-5">
      <About />
    </div>
     */}
    
   
   </>
  );
}

export default App;
