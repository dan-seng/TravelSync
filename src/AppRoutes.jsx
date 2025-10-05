import { Route, Routes, Navigate } from "react-router-dom";
import App from "./App";
import MyTrips from "./components/MyTrips";
import Deals from "./components/Deals";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<div>Home Page</div>} />
            <Route path="/my-trips" element={<MyTrips />} />
            <Route path="/deals" element={<Deals />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}
