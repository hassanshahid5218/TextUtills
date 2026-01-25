import React from 'react'
import { useState } from 'react';

export default function Textform(props) {
    const[text,settext]=useState("");
    const handleonchage=(event)=>{
        settext(event.target.value)
    }
    const hadleuppercase=()=>{
        settext(text.toUpperCase())
    }
    const hadlelowercase=()=>{
        settext(text.toLowerCase())
    }
    const handlecleartext=()=>{
        settext("")
    }
   

  return (
    <>
    <div >
        <div className="mb-3">
            <label htmlFor="exampleFormControlTextarea1" className="form-label">{props.title}</label>
            <textarea className="form-control" id="exampleFormControlTextarea1" value={text} onChange={handleonchage} rows="8"></textarea>
        </div>
        <button type="button" className="btn btn-primary my-2 mx-3" onClick={hadleuppercase}>Convet To Uppercase</button>
        <button type="button" className="btn btn-primary my-2 mx-3" onClick={hadlelowercase}>Convet To Lowercase</button>
        <button type="button" className="btn btn-danger my-2 mx-3" onClick={handlecleartext}>Clrea Text here</button>
        <div className="container my-4">
            <h2>Your Text Summary</h2>
            <p>{text.split(" ").filter((element)=>{return element.length!==0}).length} words and {text.length} characters</p>
            <p> {text.split(" ").filter((element)=>{return element.length!==0}).length/200} Minutes to read this text</p>
            <h2>Preview</h2>
            <p>{text}</p>

        </div>
    </div>
    </>
  )
}
