import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 p-4 text-white flex justify-between">
      <h1 className="text-xl font-bold">Hotel Reservation</h1>
      <div>
        <Link to="/" className="px-2">Home</Link>
        <Link to="/hotels" className="px-2">Hotels</Link>
        <Link to="/login" className="px-2">Login</Link>
        <Link to="/register" className="px-2">Register</Link>
      </div>
    </nav>
  );
};

export default Navbar;
