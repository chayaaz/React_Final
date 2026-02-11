import EmployeeCard from "../components/EmployeeCard.jsx";
import { useEmployees } from "../context/EmployeesContext.jsx";

export default function Favorites() {
  const { favs } = useEmployees();

  return (
    <>
      <div className="container">
        <div style={{ padding: 18 }}>
          <h2 style={{ margin: "12px 0 8px" }}>Your favorite employees</h2>

          {favs.length === 0 ? (
            <div className="empty">
              No favorites yet... <br />
            </div>
          ) : (
            <div className="grid">
              {favs.map((item) => (
                <EmployeeCard
                  key={item.favKey}
                  emp={item.emp}
                  index={item.index}
                  seed={item.seed}
                  showMoreInfoButton={false}
                  clickable={true}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
