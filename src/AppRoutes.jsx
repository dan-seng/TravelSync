import { Route, Routes, Navigate } from "react-router-dom";
import App from "./App";
import MyTrips from "./pages/MyTrips";
import Deals from "./pages/Deals";
import Profile from "./pages/Profile"
import HomePage from "./pages/HomePage";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/my-trips" element={<MyTrips />} />
            <Route path="/deals" element={<Deals />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}
