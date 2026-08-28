import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-end border-b border-gray-300 bg-gray-100 py-4">
      <ul className="flex flex-row gap-6 pr-10">
        <li>
          <Link to="/" className="font-semibold">Home</Link>
        </li>
        <li>
          <Link to="/owner" className="font-semibold">Owner</Link>
        </li>
      </ul>
    </nav>
  );
}
