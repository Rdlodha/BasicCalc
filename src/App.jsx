import { useState } from 'react';
import { useEffect } from 'react';
import Buttons from './components/Buttons';
import { symbols } from '../public/config'; '../public/config';


import './App.css'

function App() {
  // function calculate() {
  //       const input = document.getElementById("expression").value;

  //       try {
  //         // Evaluate the expression with proper BODMAS using Function
  //         const result = Function(`'use strict'; return (${input})`)();
  //         document.getElementById("result").textContent = result;
  //       } catch (error) {
  //         document.getElementById("result").textContent = "Invalid expression!";
  //       }
  //     }

  
  const [input, setinput] = useState("");
  const [tru,setTru]=useState(false);


  // const handleClick = (function {
  //   return input;
  // })();


  
 
  




  return (
    <>

      <section name="calc" className='nothing'>
        <div className="calc-body">
          <div className="display">
            <input type="string" onChange={(e) => setinput(e.target.value)} value={input} id='inputs' autoFocus/>
          </div>
          <div className="memoryFn">
            {symbols.memoryFn.map((value, index) =>{return <Buttons value={value} key={index} onclick={(e)=>setinput(input + `${value}`)}></Buttons>}
                )}
          </div>
            {/* math function like root , percentage , inverse  ,square */}
          <div>
            <div className="math">
                {symbols.Basicmath.map((value, index) =>{return <Buttons value={value} key={index} onclick={(e)=>setinput(input + `${value}`)}></Buttons>}
                )}
            </div>
            <div className="number">
              {symbols.number.map((value, index) =>{return <Buttons value={value} key={index} onclick={(e)=>setinput(input + `${value}`)}></Buttons>}
                )}
              <Buttons value="=" onclick={
                () => {
                  const fn = new Function("input", "return " + input);
                  setinput(fn(input));
                
              }}
              />
            </div>
          </div>

            
        </div>

        
      </section>

    </>

  )


}



export default App;
