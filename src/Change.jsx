import { useState } from "react";

export default function Change() {
    let [bool, Setbool] = useState(false)
    function fontChange() {
        bool != true ? Setbool(true) : Setbool(false);
    }

    return (
        <div>
            <h1>Font {bool ? <span style={{ color: "green" }}>green hai</span> : <span style={{ color: "red" }}>red hai</span>}</h1>
            <button onClick={fontChange}>Click me</button>
            <br/><p>{bool.toString()}</p>
        </div>

    )
}