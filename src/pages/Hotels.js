import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import HotelCard from "../components/HotelCard";

const Hotels = () => {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    const fetchHotels = async () => {
      const res = await api.get("/hotels");
      setHotels(res.data);
    };
    fetchHotels();
  }, []);

  return (
    <div className="p-6 grid grid-cols-3 gap-4">
      {hotels.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} />
      ))}
    </div>
  );
};

export default Hotels;
