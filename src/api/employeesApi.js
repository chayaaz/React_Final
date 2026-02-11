async function safeJson(res) {
  try { return await res.json(); } catch { return null; }
}

export async function fetchEmployees(companySeed, results = 10) {
  const seed = encodeURIComponent(companySeed);
  const url1 = `https://randomuser.me/api/?results=${results}&seed=${seed}`;

  // Primary
  try {
    const res = await fetch(url1);
    if (!res.ok) throw new Error("API error");
    const data = await safeJson(res);
    if (data?.results && Array.isArray(data.results)) return data.results;
    throw new Error("Bad payload");
  } catch (e) {
    // Fallback (only if primary fails)
    const url2 = "https://monkeys.co.il/api2/wo.php";
    const res2 = await fetch(url2);
    if (!res2.ok) throw new Error("Fallback API error");
    const data2 = await safeJson(res2);

    // Try common shapes
    if (data2?.results && Array.isArray(data2.results)) return data2.results;
    if (Array.isArray(data2)) return data2.slice(0, results);
    if (data2?.data && Array.isArray(data2.data)) return data2.data.slice(0, results);

    throw new Error("Fallback bad payload");
  }
}
