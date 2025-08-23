import "./App.css";
import { Outlet } from "react-router-dom";
import image from "../src/assets/react.svg";
import { useEffect, useState } from "react";

function App() {
    const [text, setText] = useState("");
    const API_KEY = "AIzaSyAZ6P2dYpd7RYTP-6x7zaI71BMjnHKmI1s";
    const handleSubmit = (e) => {
        e.preventDefault();
        fetch("data/ListByKeyword.json")
            .then((response) => response.json)
            .then((data) => console.log(data));
    };
    useEffect(() => {
        fetch("data/ListByLocation.json")
            .then((response) => response.json())
            .then((data) => console.log(data));
    }, []);

    return (
        <>
            <div className="flex">
                <div className="flex px-20">
                    <img src={image} alt="logo" />
                    <span>Youtube</span>
                </div>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Search..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                    <button>
                        <img src={image} alt="search" />
                    </button>
                </form>
            </div>
            <div id="detail">
                <Outlet />
            </div>
        </>
    );
}

export default App;
