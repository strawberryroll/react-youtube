import "./App.css";
import { Outlet } from "react-router-dom";
import SearchHeader from "./components/SearchHeader";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();
window.__TANSTACK_QUERY_CLIENT__ = queryClient; // devtools for chrome을 위한 코드

function App() {
    return (
        <>
            <QueryClientProvider client={queryClient}>
                <SearchHeader />
                <Outlet />
            </QueryClientProvider>
        </>
    );
}

export default App;
