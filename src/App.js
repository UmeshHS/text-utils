
import './App.css';
import Alert from './components/Alert';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import React, { useState } from 'react';

function App() {
  const[mode , setMode] =useState('light')
  const[alert, setAlert]=useState(null)
  const showAlert =(message , type)=>{
    setAlert({
      msg:message,
      type:type
    })
    setTimeout(() => {
      setAlert(null)
    }, 2000);
  } 
  const toggleMode =()=>{
    if(mode === 'dark'){
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("light mode is enabled",'success')
    }
    else{
      setMode('dark');
      document.body.style.backgroundColor = '#042743';
      showAlert("dark mode is enabled",'success')
    }
  }
  return (
    <> 
  <Navbar title="Textutils" mode={mode} toggleMode={toggleMode}/>
  <Alert alert={alert}/>
  <div className="container my-3">
  <Textform showAlert={showAlert}heading="enter the text" mode={mode} />
  </div>
  </>
  );
}

export default App;
