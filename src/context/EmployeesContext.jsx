import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { fetchEmployees } from "../api/employeesApi.js";
import { loadFavs, saveFavs, isFav } from "../utils/favStorage.js";

const EmployeesContext = createContext(null);

export function EmployeesProvider({ children }) {
  const [company, setCompany] = useState("google");
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [favs, setFavs] = useState(() => loadFavs());

  useEffect(() => {
    saveFavs(favs);
  }, [favs]);

  async function searchEmployees(nextCompany) {
    const seed = (nextCompany || "").trim();
    if (!seed) return;

    setCompany(seed);
    setLoading(true);
    setErrorMsg("");

    try {
      const results = await fetchEmployees(seed, 10);
      setEmployees(results);
    } catch (e) {
      setErrorMsg("לא הצלחתי להביא עובדים מהשרת כרגע. נסי שוב בעוד רגע.");
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  }

  function buildFavKey(seed, index, emp) {
    return `${seed}::${index}::${emp?.email || "noemail"}`;
  }

  function toggleFav(seed, index, emp) {
    const favKey = buildFavKey(seed, index, emp);
    setFavs((prev) => {
      if (isFav(prev, favKey)) return prev.filter((x) => x.favKey !== favKey);
      return [{ favKey, seed, index, emp }, ...prev];
    });
  }

  function getEmployeeBySeedAndIndex(seed, index) {
    const fromFav = favs.find((x) => x.seed === seed && x.index === index);
    if (fromFav) return fromFav.emp;
    return employees[index] || null;
  }

  const value = useMemo(
    () => ({
      company,
      employees,
      loading,
      errorMsg,
      favs,
      searchEmployees,
      toggleFav,
      buildFavKey,
      getEmployeeBySeedAndIndex,
    }),
    [company, employees, loading, errorMsg, favs]
  );

  return <EmployeesContext.Provider value={value}>{children}</EmployeesContext.Provider>;
}

export function useEmployees() {
  const ctx = useContext(EmployeesContext);
  if (!ctx) throw new Error("useEmployees must be used within EmployeesProvider");
  return ctx;
}
