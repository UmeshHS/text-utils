
import React, { useState } from 'react';

export default function Textform(props) {
    const handleUpClick = ()=>{
        console.log("clicked");
        let newText = text.toUpperCase();
        setText(newText)
    }
    const handleLoClick = ()=>{
      console.log("clicked");
      let newText = text.toLowerCase();
      setText(newText)
  }
    const handleOnChange = (event)=>{
        console.log("on change");
        setText(event.target.value);
    }
    const handleCopy =()=>{
        console.log("iam copy");
        var text = document.getElementById("mybox");
        text.select();
        navigator.clipboard.writeText(text.value);
      props.showAlert("copied",'success')

    }
    const handleExtraSpaces = ()=>{
      var newText= text.split(/[ ]+/);
      setText(newText.join(" "))
    }
    const [text, setText] = useState(" ");
    //setText("new text")    
  return (
    <>
    <div className="container"  style={{color: props.mode === 'dark'? 'white' : '#042743'}}>
        <h1>{props.heading}</h1>
        <div className="mb-3">

        
        <textarea className="form-control" id="mybox" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode === 'light'? 'white' : 'grey',color: props.mode === '#042743'? 'white' : '#042743',border : '2px solid {props.mode}'}} rows="3"></textarea>
        
        </div>
        <button className="btn btn-primary mx-1" onClick={handleUpClick}>Convert to Upppercase</button>
        <button className="btn btn-primary mx-1" onClick={handleLoClick}>Convert to lowercase</button>
        <button className="btn btn-primary mx-1" onClick={handleCopy}>Copy text</button>
        <button className="btn btn-primary mx-1" onClick={handleExtraSpaces}>remove spaces</button>
    </div>
    <div className="container my-3" style={{color: props.mode === 'dark'? 'white' : '#042743'}}><h3>the text summary</h3>
    <p>{text.split(" ").length} words and {text.length} characters </p>
    <p>{0.008 * text.split(" ").length} minutes read</p>
    <h3>preview</h3>
    <p>{text}</p>
    </div>
    </>
  )
}
