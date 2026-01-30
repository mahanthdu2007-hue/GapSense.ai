// data/gaps.ts

export type Gap = {
  lat: number
  lng: number
  area: string
  category: string
  score: number
}

export const gaps: Gap[] = [
  {
    lat: 12.2958,
    lng: 76.6394,
    area: "Ashokapuram",
    category: "Late-night food",
    score: 0.45,
  },
  {
    lat: 12.3045,
    lng: 76.6552,
    area: "Race Course",
    category: "EV charging",
    score: 0.7,
  },
  {
    lat: 12.3119,
    lng: 76.6318,
    area: "Vijayanagar",
    category: "Pharmacy access",
    score: 0.9,
  },
]
