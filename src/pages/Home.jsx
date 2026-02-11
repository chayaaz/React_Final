import { useEffect, useState } from "react";
import { useEmployees } from "../context/EmployeesContext.jsx";
import EmployeeCard from "../components/EmployeeCard.jsx";

export default function Home() {
  const { company, employees, loading, errorMsg, searchEmployees } = useEmployees();
  const [input, setInput] = useState(company);

  useEffect(() => {
    if (employees.length === 0) {
      searchEmployees(company);
    }
  }, []);

  function onSearch() {
    searchEmployees(input);
  }

  return (
    <>
      <div className="container">
        <div className="hero">
          <div className="hero-inner">
            <div className="hero-title">Employees Search</div>
            <div className="hero-sub">Search by company name (example: google, apple, wix)</div>

            <div className="search-row">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && onSearch()}
                placeholder="Enter company name..."
              />
              <button className="btn" onClick={onSearch} disabled={loading}>
                search
              </button>
            </div>

            {errorMsg && <div className="err">{errorMsg}</div>}
          </div>
        </div>

        <div className="section-title">Employees of the month</div>

        <div className="grid">
          {loading ? (
            <div className="center" style={{ gridColumn: "1 / -1", padding: 18 }}>
              Loading...
            </div>
          ) : (
            employees.map((emp, idx) => (
              <EmployeeCard key={emp.email || idx} emp={emp} index={idx} seed={company} showMoreInfoButton={true} />
            ))
          )}
        </div>
      </div>
    </>
  );
}
