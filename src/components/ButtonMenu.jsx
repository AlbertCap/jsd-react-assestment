import { NavLink } from "react-router-dom";

export default function ButtonMenu() {
  return (
    //User Home Section Admin Home Section
    <div className="flex flex-col items-center gap-6 py-10 text-center">
      <h1 className="text-4xl font-bold">
        Generation Thailand <br />
        React = Assetment
      </h1>
      <div className="flex gap-6">
        <NavLink to="/home">
          {({ isActive }) => (
            <span
              className={`rounded-lg bg-white px-6 py-3 shadow ${isActive ? "font-bold" : ""}`}
            >
              User Home Section
            </span>
          )}
        </NavLink>
        <NavLink to="/admin">
          {({ isActive }) => (
            <span
              className={`rounded-lg bg-white px-6 py-3 shadow ${isActive ? "font-bold" : ""}`}
            >
              Admin Home Section
            </span>
          )}
        </NavLink>
      </div>
    </div>
  );
}
