/* ------------------------------------------------------------------
   PROOF OF WORK — edit this file only.

   Each area of expertise has a list of organisations. An entry is only
   PUBLISHED on the live site when it has BOTH:
     - logo : the official logo file, e.g. "/images/proof/landmark.png"
              (put the files in /public/images/proof/)
     - href : the organisation's official website or verified social page

   Entries missing either one stay hidden in production, as the brief asks.
   While developing (npm run dev) they show as grey "awaiting" tiles, so
   you can see the layout.

   Only add organisations where Ella's involvement is verified, and file
   them under the right category.
------------------------------------------------------------------- */

export type ProofEntry = {
  name: string;
  logo: string; // "" until the official logo is confirmed
  href: string; // "" until the official link is confirmed
};

export const proofOfWork: Record<string, ProofEntry[]> = {
  /* Business Strategy & Enterprise Development
     Add verified businesses and organisations supported through strategy,
     consulting or enterprise development. */
  strategy: [
    // { name: "Business name", logo: "/images/proof/business-name.png", href: "https://..." },
  ],

  /* Business Operations & Venue Management */
  operations: [
    { name: "Landmark", logo: "/images/logo-2.png", href: "https://www.instagram.com/landmark_centre?fqnt=bWplZXYyajRvczlp" },
    { name: "The Podium", logo: "/images/logo-9.png", href: "https://www.instagram.com/thepodiumlekki?cnvx=NGJld2JoN3FrbnY=" },
    { name: "The Jewel Aeida", logo: "/images/logo-3.png", href: "https://www.instagram.com/thejewelaeida?knvt=NjhrbGV4MXVqa2Vz" },
    { name: "The EUI Centre", logo: "/images/logo-7.png", href: "https://www.instagram.com/euicentre?cnvx=YjFxNWs5cHlwMTVu" },
    { name: "ICC Awka", logo: "", href: "" },
    { name: "National Theatre Lagos", logo: "/images/logo-5.png", href: "https://www.instagram.com/nationaltheatrenigeria?jplx=MTJidmYzdWZyNzk4dw==" },
    { name: "Hard Rock Lagos", logo: "/images/logo-8.png", href: "https://cafe.hardrock.com/lagos/" },
  ],

  /* Events, Entertainment & Hospitality */
  events: [
    { name: "MTN at 10", logo: "/images/mtn.png", href: "https://www.vanguardngr.com/2011/09/d%E2%80%99banj-whizkid-naeto-c-rock-mtn-10-concert/amp/" },
    { name: "The Headies", logo: "/images/headies.png", href: "https://theheadies.com/" },
    { name: "Climate Action African Forum (CAAF)", logo: "/images/climate.png", href: "https://www.premiumtimesng.com/news/705529-caaf24-advocates-seek-financial-technological-support-for-climate-action.html?tztc=1" },
    { name: "Anambra State Investment Summit", logo: "/images/logo-1.png", href: "https://www.instagram.com/reel/Cyu8Zg_s9mI/?cnvx=NWN5YmV5MGxlY2dz" },
    { name: "EU-Nigerian Business Summit", logo: "", href: "" },
    { name: "Dave in Lagos", logo: "", href: "" },
  ],

  /* Leadership & Organisational Development
     Add verified organisations where Ella contributed to leadership, team
     development, organisational structure or operational management. */
  leadership: [
    // { name: "Organisation name", logo: "/images/proof/organisation.png", href: "https://..." },
  ],
};