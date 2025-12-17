import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

export default function Todo() {

    let [arr, SetArr] = useState([{ task: "run", id: uuidv4(), done: false }]);
    let [inp, SetInp] = useState("");
    let styles = { color: "red" };
    function AddTask() {
        console.log("todo added");
        if (inp) {
            SetArr([...arr, { task: inp, id: uuidv4() }]);
            SetInp("");
        }
    }

    function DetectChange(event) {
        SetInp(event.target.value);  //initialize "inp" with event.target.value
        console.log(event.target.value);
    }

    function DeleteTask(id) {
        console.log("task deleted");
        console.log(id);
        SetArr(arr.filter(task => task.id != id));
    }

    function UpperCaseAll() {
        SetArr(arr.map(arr => ({ ...arr, task: arr.task.toUpperCase() })));
    }
    function UpperCaseOne(id, currtask) {
        SetArr(arr.map(arr => arr.id === id ? { ...arr, task: currtask.toUpperCase() } : arr));
        console.log(id, currtask, arr);
    }
    function LowerCaseOne(id, currtask) {
        SetArr(arr.map(arr => arr.id === id ? { ...arr, task: currtask.toLowerCase() } : arr));
        console.log(currtask);
    }

    function MarkAsDone(id) {
        SetArr(arr.map(item => item.id === id ? { ...item, done: !item.done } : item));
    }

    return (
        <div>
            <h1>Todo-Game</h1><br />
            <input type="text" onChange={DetectChange} value={inp} />
            <button onClick={AddTask}>Add Task</button>
            <br /><h3>All Task</h3>
            <hr />
            <ul>
                {arr.map(arr => <li key={arr.id} style={{ textDecoration: arr.done ? "line-through" : "none" }}>
                    &nbsp;&nbsp;&nbsp;&nbsp;{arr.task} &nbsp;&nbsp;&nbsp;
                    <button onClick={() => { DeleteTask(arr.id) }}>Delete</button>
                    <button onClick={UpperCaseAll}>UppercaseAll</button>
                    <button onClick={() => { UpperCaseOne(arr.id, arr.task, arr) }}>UpperCaseOne</button>
                    <button onClick={() => { LowerCaseOne(arr.id, arr.task, arr) }}>LowerCaseOne</button>
                    <button onClick={() => { MarkAsDone(arr.id) }}>MarkAsDone</button>
                </li>)}
            </ul>
        </div>
    )
}