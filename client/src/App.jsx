import { BrowserRouter, Routes, Route } from "react-router-dom";

import Customer from "./pages/CustomerPage";
import Admin from "./pages/AdminPage";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Customer />} />
                <Route path="/admin" element={<Admin />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;