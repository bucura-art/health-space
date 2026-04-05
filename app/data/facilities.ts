export interface Facility {
  id: number;
  name: string;
  type: 'kiosk' | 'clinic' | 'youth' | 'onestop';
  location: string;
  services: string[];
  coords: { x: string; y: string }; // Percentage based for the image map
  gmaps: string;
  color: string;
}

export const facilities: Facility[] = [
  {
    id: 1,
    name: "Free Condom Kiosk",
    type: 'kiosk',
    location: "Kigali City",
    services: ["Free Condoms", "SRH Info"],
    coords: { x: '60%', y: '49%' },
    gmaps: "https://maps.app.goo.gl/3jSjyToRLNtm9h2X8",
    color: "bg-red-500"
  },
  {
    id: 2,
    name: "Isange One Stop Center",
    type: 'onestop',
    location: "Kacyiru Hospital",
    services: ["GBV Support", "Medical Legal", "Counseling"],
    coords: { x: '55%', y: '49%' },
    gmaps: "https://maps.app.goo.gl/FzLuPw9QNydMsW3m9",
    color: "bg-purple-500"
  },
  {
    id: 3,
    name: "Musanze Youth Center",
    type: 'youth',
    location: "Musanze Town",
    services: ["Free Condoms", "Sports", "Talent Shows"],
    coords: { x: '40%', y: '38%' },
    gmaps: "https://maps.app.goo.gl/k3Wcu2JgGic749yR8",
    color: "bg-green-500"
  },
  {
    id: 4,
    name: "Rubavu Health Clinic",
    type: 'clinic',
    location: "Gisenyi Town",
    services: ["STI Testing", "Vaccinations", "Family Planning"],
    coords: { x: '25%', y: '55%' },
    gmaps: "https://maps.app.goo.gl/TXsYNezJgR5iVFdo9",
    color: "bg-blue-500"
  }
];