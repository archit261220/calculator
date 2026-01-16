import "bootstrap/dist/css/bootstrap.min.css"
import style from "./components/container.module.css"
import inputStyle from "./components/input.module.css"
import Buttons from "./components/Buttons.jsx"
import Display from "./Display.jsx"
import { useState} from "react"


function App() {
  let[curvalue,nextvalue]=useState(3)

  
  let handleonKey=(event)=>{
    console.log(event.target.
innerText)
console.log(event)
let val =event.target.
innerText;
if(val=="c"){
  console.log(val)
  val= '';
  nextvalue(val)

}
else if(val=="="){
  const result =eval(curvalue)
  nextvalue(result)
}
  else{
   const newvalue=curvalue+event.target.innerText
   console.log(newvalue)
   nextvalue(newvalue)
  }
  
}
  
  return (
    <>
      <div className={style.container}>
        <h5>Welcome to the Calculator</h5>
     
        <Display curvalue={curvalue}></Display>
        <Buttons handleonKey={handleonKey}></Buttons>
      </div>
    </>
  )
}

export default App
