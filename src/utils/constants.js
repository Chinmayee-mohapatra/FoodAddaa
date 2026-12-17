// Swiggy API requests go through our own /api/swiggy route (vercel.json
// rewrite in production, .proxyrc.json in local dev), so no CORS proxy is needed.
const SWIGGY_API = "/api/swiggy";

// Old CORS proxy, no longer online (proxy.cors.sh does not resolve):
// const CORS_POLICY = "https://proxy.cors.sh/";

export const LOGIN_CDN_URL =
  "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_1340/Lunch1_vlksgq";

export const USER_AVATAR =
  "https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png";

export const CDN_URL =
  "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";

export const MENU_CDN_URL =
  "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/";

export const SWIGGY_RES_LIST_API = `${SWIGGY_API}/restaurants/list/v5?offset=0`;

export const MENU_API = `${SWIGGY_API}/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=`;

export const OFFER_ICON =
  "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_28,h_28/Store_Assets/Icons/OfferIconCart";

export const FLAT_OFFER_ICON =
  "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_28,h_28/rng/md/ads/production/41883e85327a5a799d45d9b95f3510a3";

export const BODY_OFFER_BANNER =
  "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_680,h_400/";

export const ITEMS_ICON =
  "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_160,h_192/";

// Swiggy removed these location APIs (they return 404). Location search now
// uses the city list in sampleLocations.js. Kept for reference:
// export const LOCATION_API = `${SWIGGY_API}/misc/place-autocomplete?input=`;
//
// export const ADDRESS_API = `${SWIGGY_API}/misc/address-recommend?place_id=`;
