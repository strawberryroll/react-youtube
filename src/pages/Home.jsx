import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import image from "../assets/react.svg";

export default function Home() {
    const [text, setText] = useState("");
    return (
        <>
            <div className="flex">
                <div className="flex px-20">
                    <img src={image} alt="logo" />
                    <span>Youtube</span>
                </div>
                <form>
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
