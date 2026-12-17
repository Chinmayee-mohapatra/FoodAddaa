// Swiggy removed its place-autocomplete API, so location search uses this
// built-in list of cities instead. Shapes match what the old API returned:
// search results have place_id/description, and the chosen place supplies
// city, lat, lng and address for the location slice.
const SAMPLE_LOCATIONS = [
  { city: "Delhi", state: "Delhi", lat: 28.6139, lng: 77.209 },
  { city: "Gurugram", state: "Haryana", lat: 28.4595, lng: 77.0266 },
  { city: "Noida", state: "Uttar Pradesh", lat: 28.5355, lng: 77.391 },
  { city: "Mumbai", state: "Maharashtra", lat: 19.076, lng: 72.8777 },
  { city: "Pune", state: "Maharashtra", lat: 18.5204, lng: 73.8567 },
  { city: "Bengaluru", state: "Karnataka", lat: 12.9716, lng: 77.5946 },
  { city: "Hyderabad", state: "Telangana", lat: 17.385, lng: 78.4867 },
  { city: "Chennai", state: "Tamil Nadu", lat: 13.0827, lng: 80.2707 },
  { city: "Kolkata", state: "West Bengal", lat: 22.5726, lng: 88.3639 },
  { city: "Bhubaneswar", state: "Odisha", lat: 20.2961, lng: 85.8245 },
  { city: "Ahmedabad", state: "Gujarat", lat: 23.0225, lng: 72.5714 },
  { city: "Jaipur", state: "Rajasthan", lat: 26.9124, lng: 75.7873 },
  { city: "Lucknow", state: "Uttar Pradesh", lat: 26.8467, lng: 80.9462 },
  { city: "Chandigarh", state: "Chandigarh", lat: 30.7333, lng: 76.7794 },
  { city: "Indore", state: "Madhya Pradesh", lat: 22.7196, lng: 75.8577 },
  { city: "Kochi", state: "Kerala", lat: 9.9312, lng: 76.2673 },
].map((place) => ({
  ...place,
  place_id: place.city.toLowerCase(),
  description: `${place.city}, ${place.state}, India`,
}));

export const searchLocations = (query) => {
  const q = query?.trim().toLowerCase();
  if (!q) return [];
  return SAMPLE_LOCATIONS.filter((place) =>
    place.description.toLowerCase().includes(q),
  );
};

export const getLocationById = (placeId) =>
  SAMPLE_LOCATIONS.find((place) => place.place_id === placeId);
