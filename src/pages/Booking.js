import { useState, useContext } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axiosConfig";
import { AuthContext } from "../context/AuthContext";

const Booking = () => {
  const { roomId } = useParams();
  const { user } = useContext(AuthContext); // AuthContext থেকে user আনো
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [message, setMessage] = useState("");

  const handleBooking = async (e) => {
    e.preventDefault();

    // ✅ Frontend validation
    if (checkOut < checkIn) {
      setMessage("❌ Check-out date must be after check-in date");
      return;
    }

    try {
      const payload = {
        user: { id: user.id },
        room: { id: roomId },
        checkInDate: checkIn,
        checkOutDate: checkOut,
      };

      const res = await api.post("/bookings", payload);
      setMessage("Booking successful! ✅");
      console.log("Booking response:", res.data);
    } catch (err) {
      console.error("Error booking room:", err);
      setMessage("Booking failed ❌");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleBooking}
        className="bg-white p-6 rounded shadow-md w-96"
      >
        <h2 className="text-2xl mb-4">Book Room {roomId}</h2>
        <label className="block mb-2">Check-in Date</label>
        <input
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="border p-2 mb-4 w-full"
        />
        <label className="block mb-2">Check-out Date</label>
        <input
          type="date"
          value={checkOut}
          min={checkIn} // ✅ checkout date must be >= check-in date
          onChange={(e) => setCheckOut(e.target.value)}
          className="border p-2 mb-4 w-full"
        />
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded w-full"
        >
          Confirm Booking
        </button>
        {message && <p className="mt-4 text-center">{message}</p>}
      </form>
    </div>
  );
};

export default Booking;
