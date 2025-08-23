import "./App.css";
import { Link, Outlet, useNavigate } from "react-router-dom";
import image from "../src/assets/react.svg";
import { useState } from "react";

function App() {
    const [text, setText] = useState("");
    const navigate = useNavigate();
    const API_KEY = "AIzaSyAZ6P2dYpd7RYTP-6x7zaI71BMjnHKmI1s";
    const handleSubmit = (e) => {
        e.preventDefault();
        navigate(`/videos/${text}`);
        setText("");
        // fetch("data/ListByKeyword.json")
        //     .then((response) => response.json)
        //     .then((data) => console.log(data));
    };
    // useEffect(() => {
    //     fetch("data/ListByLocation.json")
    //         .then((response) => response.json())
    //         .then((data) => console.log(data));
    // }, []);

    return (
        <>
            <div className="flex">
                <div className="flex px-20">
                    <Link to="/">
                        <img src={image} alt="logo" />
                    </Link>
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
