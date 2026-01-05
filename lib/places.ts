import axios from "axios";

export async function findNearbyPlaces(lat: number, lng: number) {
  const query = `
    [out:json];
    (
      node(around:8000,${lat},${lng})["tourism"];
      node(around:8000,${lat},${lng})["amenity"="restaurant"];
      node(around:8000,${lat},${lng})["historic"];
    );
    out 5;
  `;

  const res = await axios.post(
    "https://overpass-api.de/api/interpreter",
    query,
    { headers: { "Content-Type": "text/plain" } }
  );

  return res.data.elements.map((e: any) => ({
    name: e.tags?.name,
    lat: e.lat,
    lng: e.lon,
    type:
      e.tags?.tourism ||
      e.tags?.amenity ||
      e.tags?.historic ||
      "place",
  }));
}
