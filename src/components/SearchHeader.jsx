import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FaYoutube, FaSearch } from "react-icons/fa";

export default function SearchHeader() {
    const { keyword } = useParams();
    const navigate = useNavigate();
    const [text, setText] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        navigate(`/videos/${text}`);
        // fetch("data/ListByKeyword.json")
        //     .then((response) => response.json)
        //     .then((data) => console.log(data));
    };

    useEffect(() => {
        setText(keyword || "");
    }, [keyword]);

    return (
        <header className="w-full flex p-4 text-2xl border-b border-zinc-600 mb-4">
            <Link to="/">
                <div className="flex items-center px-20">
                    <FaYoutube color="#ff0000" size="2.25rem" />
                    <h1 className="ml-2 text-3xl font-bold">Youtube</h1>
                </div>
            </Link>
            <form
                className="w-full flex justify-center"
                onSubmit={handleSubmit}
            >
                <input
                    className="w-7/12 p-2 outline-none bg-black text-gray-50"
                    type="text"
                    placeholder="Search..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <button className="bg-zinc-600 px-4">
                    <FaSearch />
                </button>
            </form>
        </header>
    );
}
