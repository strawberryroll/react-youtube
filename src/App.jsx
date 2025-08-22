import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Video from "./pages/Video";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
        children: [
            {
                path: "videos/:videoId",
                element: <Video />,
            },
        ],
    },
]);

function App() {
    return <RouterProvider router={router} />;
}

export default App;
