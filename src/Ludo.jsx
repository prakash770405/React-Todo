import { useState } from 'react';
export default function Ludo() {
    let [arr, SetArr] = useState(["no arr"]);    //Initialize deafault value of array with "no arr" value in arr variable

    let [obj, SetObj] = useState({ Blue: 0, Yellow: 1 });  //Initialize deafault value of object with { Blue: 0, Yellow: 1 } value 
  
    function UpdateBlue() {
        // arr.push("blue moves");   // This won't work for pushing new value into an array 
        // SetArr([...arr,"Blue Triggered"]);   // correct way to push new value into an array 

        // SetObj({ ...obj, Red: 3 })    // This will work but it's not best practise for pushing new value into an object
    
        SetObj(obj => ({ ...obj, Red: 3 }));     //Pushing new obj with "Red:3" value  and corret way 
        console.log(obj, "blue button triggered");
    }
    function UpdateYellow() {
        // arr.push("Yellow moves");
        SetArr([...arr, "Yellow Triggered"]);        //Pushing new array value into an array  with "Yellow Triggered" value 
        console.log(arr, "Yellow button triggered");
    }
    function UpdateGreen() {
        // arr.push("Green moves");
        SetArr([...arr, "Green Triggered"]);
        console.log(arr, "Green button triggered");
    }
    function UpdateRed() {
        // arr.push("Red moves");
        SetArr([...arr, "Red Triggered"]);
        console.log(arr, "Red button triggered");
    }

    return (
        <div>
            <h4>Blue=&nbsp;&nbsp;{JSON.stringify(obj)}</h4>
            <button style={{ backgroundColor: "blue" }} onClick={UpdateBlue}>Blue</button><br />
            <h4>Yellow=&nbsp;&nbsp;{arr}</h4>
            <button style={{ backgroundColor: "Yellow" }} onClick={UpdateYellow}>Yellow</button><br />
            <h4>Green=&nbsp;&nbsp;{arr}</h4>
            <button style={{ backgroundColor: "Green" }} onClick={UpdateGreen}>Green</button><br />
            <h4>Red=&nbsp;&nbsp;{arr}</h4>
            <button style={{ backgroundColor: "Red" }} onClick={UpdateRed}>Red</button>
        </div>
    )
}