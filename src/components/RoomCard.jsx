import { Link } from "react-router-dom";

const RoomCard = ({ room }) => {
  return (
    <div className="border p-4 rounded shadow">
      <h2 className="text-lg">Room {room.roomNumber}</h2>
      <p>Price: ${room.price}</p>
      <p>{room.available ? "Available" : "Booked"}</p>
      {room.available && (
        <Link to={`/booking/${room.id}`} className="text-green-500">Book Now</Link>
      )}
    </div>
  );
};

export default RoomCard;
