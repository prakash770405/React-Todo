import { useState } from "react";

export default function Liked() {
    let styles = { color: "red" };
    const [liked, setLiked] = useState(false);

    function isToggle() {
        liked != true ? setLiked(true) : setLiked(false);
    }

    return (
        <div>
            <h1 style={styles}>Liked</h1>
            <p onClick={isToggle}>{liked ? <i style={styles} className="fa-solid fa-heart"></i> : <i className="fa-regular fa-heart"></i>} </p>
            <p>{liked.toString()}</p>
        </div>
    )
}