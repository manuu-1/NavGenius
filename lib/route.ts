import axios from "axios";

const ORS_KEY = process.env.OPENROUTE_API_KEY;

/**
 * Geocode a place using OpenRouteService (NO 403 issues)
 */
async function geo(place: string) {
  const res = await axios.get(
    "https://api.openrouteservice.org/geocode/search",
    {
      params: {
        api_key: ORS_KEY,
        text: place,
        size: 1,
      },
    }
  );

  if (!res.data.features || res.data.features.length === 0) {
    throw new Error(`Unable to geocode location: ${place}`);
  }

  const [lng, lat] = res.data.features[0].geometry.coordinates;

  return { lat, lng };
}

/**
 * Get route between origin and destination
 */
export async function getRoute(origin: string, destination: string) {
  const start = await geo(origin);
  const end = await geo(destination);

  const routeRes = await axios.post(
    "https://api.openrouteservice.org/v2/directions/driving-car",
    {
      coordinates: [
        [start.lng, start.lat],
        [end.lng, end.lat],
      ],
    },
    {
      headers: {
        Authorization: ORS_KEY!,
        "Content-Type": "application/json",
      },
    }
  );

if (
  !routeRes.data ||
  !Array.isArray(routeRes.data.features) ||
  routeRes.data.features.length === 0
) {
  throw new Error("Route not found from OpenRouteService");
}

const feature = routeRes.data.features[0];

return {
  start,
  end,
  geometry: feature.geometry.coordinates,
  summary: feature.properties.summary,
};

}

/**
 * Extract midpoints from route geometry
 */
export function extractMidpoints(
  coords: number[][],
  count: number = 3
) {
  const step = Math.floor(coords.length / (count + 1));
  const points: { lat: number; lng: number }[] = [];

  for (let i = 1; i <= count; i++) {
    const [lng, lat] = coords[i * step];
    points.push({ lat, lng });
  }

  return points;
}
