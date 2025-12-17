import './Title.css'

export default function Title({ item, features, features2, price }) {
    console.log(features);
    console.log(features2);
    let styles = { backgroundColor: price <= 600 ? "yellow" : null };
    return (
        <div id="Title" style={styles}>
            <h1>{item}</h1>
            <p>{price}</p>
            <p>{price <= 600 ? <>discount of 10%</> : <a href='#'>Get Discount</a>}</p>
            <h2>Description</h2>
            <p>{features}</p>
            <p>{features2}</p>
        </div>
    )
}