import { getCloudinaryUrl } from "@/src/lib/cloudinary";

export interface SponsorItem {
  id: string;
  name: string;
  logo: string;
  logoKey?: string;
  tier?: "featured" | "core";
  row: number;
  url?: string;
}

export const SPONSORS: SponsorItem[] = [
  // Row 1: 3 items (North Pioneers)
  { id: "node-nokia", name: "Nokia", logo: getCloudinaryUrl("sponsors/nokia"), logoKey: "nokia", tier: "featured", row: 1, url: "https://www.nokia.com/" },
  { id: "node-redbull", name: "Red Bull", logo: getCloudinaryUrl("sponsors/red-bull"), tier: "featured", row: 1, url: "https://www.redbull.com/" },
  { id: "node-hoogway", name: "Hoogway", logo: getCloudinaryUrl("sponsors/hoogway"), tier: "core", row: 1, url: "https://hoogway.ai/" },

  // Row 2: 5 items (Mid-North Anchors)
  { id: "node-waffle", name: "The Belgian Waffle Co.", logo: getCloudinaryUrl("sponsors/belgian-waffle"), tier: "core", row: 2, url: "https://thebelgianwaffle.co/" },
  { id: "node-tvs", name: "TVS Prakruthi Bikes", logo: getCloudinaryUrl("sponsors/tvs-prakruthi"), tier: "core", row: 2, url: "https://tvsmotor.com" },
  { id: "node-herody", name: "Herody", logo: getCloudinaryUrl("sponsors/herody"), logoKey: "herody", tier: "featured", row: 2, url: "https://herody.in" },
  { id: "node-merc", name: "Akshaya Motors", logo: getCloudinaryUrl("sponsors/akshaya-motors"), tier: "featured", row: 2, url: "https://www.mercedes-benz.co.in/" },
  { id: "node-waffling-station", name: "Waffling Station", logo: getCloudinaryUrl("sponsors/waffling-station"), tier: "core", row: 2, url: "https://www.instagram.com/thewafflingstation" },

  // Row 3: 3 items (Mid-South Growth Network)
  { id: "node-attys", name: "Atty's Bakery & Confectionery", logo: getCloudinaryUrl("sponsors/attys"), tier: "core", row: 3, url: "https://attysbakery.dotpe.in/" },
  { id: "node-cube", name: "Runanywhere", logo: getCloudinaryUrl("sponsors/runanywhere"), tier: "core", row: 3, url: "https://www.runanywhere.ai/" },
  { id: "node-justvend", name: "Justvend", logo: getCloudinaryUrl("sponsors/justvend"), tier: "core", row: 3, url: "https://www.justvend.in" },

  // Row 4: 2 items (South Base Connectors)
  { id: "node-easybites", name: "EasyBites", logo: getCloudinaryUrl("sponsors/easybites"), tier: "core", row: 4, url: "https://easybites.in/" },
  { id: "node-mile", name: "mile", logo: getCloudinaryUrl("sponsors/mile"), tier: "core", row: 4, url: "https://www.mile.tech/" },

  // Additional partner logos — add each respective URL here when available.
  { id: "node-fit-muscle", name: "Fit Muscle", logo: getCloudinaryUrl("sponsors/fit-muscle"), tier: "core", row: 3, url: "https://www.fitmusclepremiumfitness.store/" },
  { id: "node-ark", name: "ARK", logo: getCloudinaryUrl("sponsors/ark"), tier: "core", row: 4, url: "https://www.arkinfo.in/" },
  { id: "node-benipoona", name: "BeNipoona", logo: getCloudinaryUrl("sponsors/benipoona"), logoKey: "benipoona", tier: "core", row: 3, url: "https://nipoona.com/" },
  { id: "node-fivespeed", name: "FiveSpeed Bike Rental", logo: getCloudinaryUrl("sponsors/fivespeed-bike-rental"), tier: "core", row: 5, url: "https://fivespeedbike.com/" },
  { id: "node-hp", name: "HP", logo: getCloudinaryUrl("sponsors/hp"), tier: "core", row: 5, url: "https://www.hp.com/in-en/home.html" },
  { id: "node-ixigo", name: "ixigo", logo: getCloudinaryUrl("sponsors/ixigo"), tier: "core", row: 5, url: "https://www.ixigo.com/" },
  { id: "node-mahindra", name: "Mahindra", logo: getCloudinaryUrl("sponsors/mahindra"), tier: "core", row: 5, url: "https://www.mahindra.com/" },
  { id: "node-studio-11", name: "Studio 11", logo: getCloudinaryUrl("sponsors/studio-11"), tier: "core", row: 5, url: "https://www.studio11.in/" },
  { id: "node-tazish", name: "Tazish", logo: getCloudinaryUrl("sponsors/tazish"), tier: "core", row: 5, url: "https://www.instagram.com/tazishpoket" },
  { id: "node-technosport", name: "Technosport", logo: getCloudinaryUrl("sponsors/technosport"), tier: "core", row: 5, url: "https://www.technosport.in/" },
  { id: "codechief", name: "codechief", logo: getCloudinaryUrl("sponsors/codechef"), tier: "core", row: 5, url: "https://www.codechef.com/" }
];
