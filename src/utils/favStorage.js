const KEY = "FAVS";

export function loadFavs() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveFavs(favs) {
  localStorage.setItem(KEY, JSON.stringify(favs));
}

export function isFav(favs, favKey) {
  return favs.some((x) => x.favKey === favKey);
}
