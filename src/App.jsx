import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./AppRoutes";
import DashboardHeader from "./components/DashboardHeader";
import Navbar from "./components/Navbar";

export default function App() {
    return (
        <BrowserRouter>
            <div>
                <Navbar />
                <DashboardHeader />
                <main>
                    <AppRoutes />
                </main>
            </div>
        </BrowserRouter>
    )
}