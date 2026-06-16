import { Link } from "react-router-dom";

const HotelCard = ({ hotel }) => {
  return (
    <div className="border p-4 rounded shadow">
      <h2 className="text-xl font-bold">{hotel.name}</h2>
      <p>{hotel.location}</p>
      <Link to={`/rooms/${hotel.id}`} className="text-blue-500">View Rooms</Link>
    </div>
  );
};

export default HotelCard;
