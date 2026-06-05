import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Accounts from "./pages/Accounts";
import Scheduler from "./pages/Scheduler";
import AIComposer from "./pages/AIComposer";

export default function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route element={<Layout/>}>
                    <Route path='/dashboard' element={<Dashboard/>}></Route>
                    <Route path='/accounts' element={<Accounts/>}></Route>
                    <Route path='/schedule' element={<Scheduler/>}></Route>
                    <Route path='/ai-composser' element={<AIComposer/>}></Route>
                </Route>
            </Routes>
        </>
    );
}
