import {useState} from 'react';


// function Print(){
//     console.log("button was clicked: ");
// }

// export default function Clicked(){
//     return(
//         <div>
//             <button onClick={Print}>Click Me</button>
//         </div>
//     )
// }


export default function Clicked(){
    //let count=0;    //pahla tarika

    let [count,setCount]=useState(0); //ye ui k components ko  re-render karayega based on the change in state.

    function incCount(){
       // count=count+1;
       setCount(count+1);
        console.log("inner=",count);
    }
    return(
        <div>
            <h2>Count={count}</h2>
            <button onClick={incCount}>count  {count}</button>
        </div>
    )
}