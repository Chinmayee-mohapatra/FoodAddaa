import React, { useEffect, useState } from "react";
import { MENU_API } from "./constants";
import sampleMenu from "./sampleMenu.json";

// Swiggy now blocks its menu API (403), so fall back to a bundled sample
// menu whenever the live request fails or returns no menu data.
const useRestaurantMenu = (resID) => {
  const [resInfo, setResInfo] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const data = await fetch(MENU_API + resID);
      if (!data.ok) throw new Error("Menu API returned " + data.status);
      const json = await data.json();
      if (!json?.data?.cards) throw new Error("Menu API returned no menu");
      setResInfo(json.data);
    } catch (err) {
      console.log("Using sample menu:", err.message);
      setResInfo({ ...sampleMenu, isSample: true });
    }
  };
  return resInfo;
};

export default useRestaurantMenu;

// Old fetchData, without the sample-menu fallback (Swiggy now returns 403):
// const fetchData = async () => {
//   const data = await fetch(MENU_API + resID);
//   const json = await data.json();
//   setResInfo(json.data);
// };
