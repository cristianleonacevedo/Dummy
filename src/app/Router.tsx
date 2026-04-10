import { BrowserRouter, Routes, Route } from "react-router-dom";
import Main from "../design/pages/Main";
import Register from "../design/pages/Register";
import Login from "../design/pages/Login";
import Home from "../design/pages/Home";

function Router() {
    return(

        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Main />}/>
                <Route path="/register" element={<Register />}/>
                <Route path="/login" element={<Login />}/>
                <Route path="/home" element={<Home />}/>
            </Routes>
        </BrowserRouter>

    )

}

export default Router;