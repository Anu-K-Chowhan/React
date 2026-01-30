import { useEffect, useState } from "react";

const App = () => {
const [data, setData] = useState([]);
const [search, setSearch] = useState("");

useEffect(() => {
    fetch("https://fakestoreapi.com/products")
    .then((res) => res.json())
    .then((d) => setData(d));
  }, []); // dependency array must be []

return (
    <div className="App">
    <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        type="text"
        placeholder="Search product..."/>

    <div className="card-section">
        {data.filter((item) =>item.category.toLowerCase().includes(search.toLowerCase()))
        .map((item) => (
            <div className="Card" key={item.id}>
            <div>
            <img src={item.image} height="200" width="200" alt={item.title} />
            </div>
            <div>{item.title}</div>
            <div>{item.category}</div>
            </div>
        ))}
    </div>
    </div>
);
};

export default App;