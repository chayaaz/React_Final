import Star from "./Star.jsx";
import { useNavigate } from "react-router-dom";
import { useEmployees } from "../context/EmployeesContext.jsx";
import { isFav } from "../utils/favStorage.js";

export default function EmployeeCard({
  emp,
  index,
  seed,
  showMoreInfoButton = true,
  clickable = false,
}) {
  const nav = useNavigate();
  const { favs, toggleFav, buildFavKey } = useEmployees();

  const favKey = buildFavKey(seed, index, emp);
  const filled = isFav(favs, favKey);

  function goDetails() {
    nav(`/employee?company=${encodeURIComponent(seed)}&index=${index}`);
  }

  return (
    <div className={"card " + (clickable ? "clickable" : "")} onClick={clickable ? goDetails : undefined}>
      <div className="card-left">
        <img className="avatar" src={emp.picture?.large} alt="employee" />
        <div className="card-info">
          <h3>{emp.name?.first} {emp.name?.last}</h3>
          <p><b>Age:</b> {emp.dob?.age}</p>
          <p><b>Country:</b> {emp.location?.country}</p>

          {showMoreInfoButton && (
            <button className="btn more-btn" onClick={(e) => { e.stopPropagation(); goDetails(); }}>
              more info
            </button>
          )}
        </div>
      </div>

      <div
        className="star"
        title={filled ? "Remove favorite" : "Save favorite"}
        onClick={(e) => { e.stopPropagation(); toggleFav(seed, index, emp); }}
      >
        <Star filled={filled} />
      </div>
    </div>
  );
}
