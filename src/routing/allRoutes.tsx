import { Routes, Route } from "react-router-dom";
import MainPage from "../pages/MainPage";

export const AllRoutesProvider = () => {
    return (
        <Routes>
            <Route path="/" element={<MainPage />} />
        </Routes>
    );
};