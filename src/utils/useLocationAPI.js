import { searchLocations } from "./sampleLocations";

export const useLocationAPI = (searchQuery, setSearchData) => {
  setSearchData(searchLocations(searchQuery));
};

// Old version, used Swiggy's place-autocomplete API (now returns 404):
// import { LOCATION_API } from "./constants";
//
// export const useLocationAPI = async (searchQuery, setSearchData) => {
//   try {
//     const data = await fetch(LOCATION_API + searchQuery);
//     const json = await data.json();
//
//     setSearchData(json?.data);
//     // console.log(lat, lng);
//   } catch (err) {
//     console.log(err);
//   }
// };
