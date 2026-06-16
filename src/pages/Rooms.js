import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axiosConfig";
import RoomCard from "../components/RoomCard";

const Rooms = () => {
  const { hotelId } = useParams();
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await api.get(`/rooms/${hotelId}`);
        setRooms(res.data);
      } catch (err) {
        console.error("Error fetching rooms:", err);
      }
    };
    fetchRooms();
  }, [hotelId]);

  return (
    <div className="p-6 grid grid-cols-3 gap-4">
      {rooms.length > 0 ? (
        rooms.map((room) => <RoomCard key={room.id} room={room} />)
      ) : (
        <p>No rooms available for this hotel.</p>
      )}
    </div>
  );
};

export default Rooms;
