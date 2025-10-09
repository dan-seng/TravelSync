import { FaMapMarkedAlt } from "react-icons/fa";

export default function Logo() {
  return (
    <div className="flex items-center gap-2 text-blue-950 text-xl font-bold">
      <FaMapMarkedAlt size={40} />
      <p className="text-2xl">TravelSync</p>
    </div>
  );
}
