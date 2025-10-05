import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <div className="flex justify-center mt-5 mb-5 text-xl">
            <Link to="/" className="text-gray-500 font-bold mr-5 hover:text-blue-500">Explore</Link>
            <Link to="/my-trips" className="text-gray-500 font-bold mr-5 hover:text-blue-500">My Trips</Link>
            <Link to="/deals" className="text-gray-500 font-bold mr-5 hover:text-blue-500">Deals</Link>
        </div>
    )
}
