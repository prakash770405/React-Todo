import Title from './Title.jsx'
import './Product.css'
export default function Product() {              // we store the array and obj in features and features2 and pass as props to title
    let options = ["good", "bad", "better"];       // this is an array
    let options44 = { a: "fabulous", b: "Amazing", c: "great" }; //this is an object
    return (
        <div id="Product">
            <Title item="pen" price="500" features={options[0]} features2={options44.a} />
            <Title item="pencil" price="600" features={options[1]} features2={options44.b}/>
            <Title item="eraser" price="700" features={options[2]} features2={options44.c} />
        </div>
    )
}