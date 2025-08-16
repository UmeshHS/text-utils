import React, {useState} from 'react'

export default function About() {
    const[myStyle , setMyStyle]= useState({
        color: 'white' ,
        backgroundColor:'black',
        border : '2px solid white'
    })
    const[btntxt , setBtnTxt]= useState("enable light mode")
    const toggleStyle =()=>{
        if(myStyle.color === 'white'){
           setMyStyle({
                color:'black',
            backgroundColor:'white',
            border : '2px solid black'
           }) 
           setBtnTxt("enable dark mode")
        }
        else{
            setMyStyle({
                color:'white',
            backgroundColor:'black',
            border : '2px solid white'
           }) 
           setBtnTxt("enable light mode")
        }
    }

  return (
    <div style={myStyle}>
      <h1> about us</h1>
<div class="accordion accordion-flush "  id="accordionFlushExample">
  <div class="accordion-item" >
    <h2 class="accordion-header">
      <button class="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
        Accordion Item #1
      </button>
    </h2>
    <div id="flush-collapseOne"  class="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div class="accordion-body" style={myStyle}>Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> class. This is the first item's accordion body.</div>
    </div>
  </div>
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button collapsed"  style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo">
        Accordion Item #2
      </button>
    </h2>
    <div id="flush-collapseTwo" class="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div class="accordion-body"  style={myStyle}>Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> class. This is the second item's accordion body. Let's imagine this being filled with some actual content.</div>
    </div>
  </div>
  <div class="accordion-item" >
    <h2 class="accordion-header">
      <button class="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree">
        Accordion Item #3
      </button>
    </h2>
    <div id="flush-collapseThree" class="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div class="accordion-body" style={myStyle}>Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> class. This is the third item's accordion body. Nothing more exciting happening here in terms of content, but just filling up the space to make it look, at least at first glance, a bit more representative of how this would look in a real-world application.</div>
    </div>
  </div>
</div>
<div>
    <button onClick={toggleStyle} type="button" className="btn btn-primary mx-3 my-3">{btntxt}</button>
</div>
    </div>
  )
}
