import { useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useEmployees } from "../context/EmployeesContext.jsx";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import Star from "../components/Star.jsx";
import { isFav } from "../utils/favStorage.js";

export default function EmployeeDetails() {
  const nav = useNavigate();
  const [params] = useSearchParams();
  const company = params.get("company") || "google";
  const index = Number.parseInt(params.get("index") || "0", 10);

  const { getEmployeeBySeedAndIndex, toggleFav, favs, buildFavKey } = useEmployees();
  const emp = getEmployeeBySeedAndIndex(company, index);

  const lat = emp?.location?.coordinates?.latitude ? Number(emp.location.coordinates.latitude) : null;
  const lng = emp?.location?.coordinates?.longitude ? Number(emp.location.coordinates.longitude) : null;

  const favKey = emp ? buildFavKey(company, index, emp) : "";
  const filled = useMemo(() => (emp ? isFav(favs, favKey) : false), [emp, favs, favKey]);

  if (!emp) {
    return (
      <>
        <div className="container">
          <div className="details">
            <h2>Not found</h2>
            <button className="btn" onClick={() => nav(-1)}>Back</button>
          </div>
        </div>
      </>
    );
  }

  const fullName = `${emp.name?.title || ""} ${emp.name?.first || ""} ${emp.name?.last || ""}`.trim();
  const street = emp.location?.street ? `${emp.location.street.name} ${emp.location.street.number}` : "";
  const city = emp.location?.city || "";
  const country = emp.location?.country || "";

  return (
    <>
      <div className="container">
        <div className="details">
          <h2>Info about: {emp.name?.first} {emp.name?.last}</h2>

          <img className="big-avatar" src={emp.picture?.large} alt="employee" />

          <p><b>Age:</b> {emp.dob?.age}</p>
          <p><b>Country:</b> {country}</p>
          <p><b>City:</b> {city}</p>
          <p><b>Email:</b> {emp.email}</p>
          <p><b>Phone:</b> {emp.phone}</p>
          <p><b>Address:</b> {street}</p>

          {(lat !== null && lng !== null) && (
            <div className="map-wrap">
              <MapContainer center={[lat, lng]} zoom={11} style={{ height: 220, width: "100%" }}>
                <TileLayer
                  attribution="&copy; OpenStreetMap contributors"
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[lat, lng]}>
                  <Popup>{emp.name?.first} {emp.name?.last}</Popup>
                </Marker>
              </MapContainer>
            </div>
          )}

          <div className="back-row">
            <button className="btn" onClick={() => nav(-1)}>Back</button>

            <div
              className="star"
              title={filled ? "Remove favorite" : "Save favorite"}
              onClick={() => toggleFav(company, index, emp)}
            >
              <Star filled={filled} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
