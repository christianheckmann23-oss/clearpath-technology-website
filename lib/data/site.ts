export const site = {
  name: "CirroFlow Technologies",
  legalName: "CirroFlow Technologies",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.cirroflowtech.com",
  phone: "440-453-6752",
  phoneHref: "tel:+14404536752",
  email: "info@cirroflowtech.com",
  city: "Amherst",
  region: "OH",
  /** Lorain County first, then the counties that border it, then the rest of the region. */
  counties: ["Lorain", "Cuyahoga", "Medina", "Erie", "Huron", "Ashland", "Summit", "Lake"],
  /** Opens Google Maps zoomed to show all of the counties above. */
  mapHref: "https://www.google.com/maps/@?api=1&map_action=map&center=41.3%2C-82.0&zoom=9",
  /** Google Analytics 4 measurement ID (public, not a secret). */
  gaId: "G-33TN7NV924",
  /** Google Tag Manager container. GA4 is loaded directly via gaId, so do not
      also add a Google tag for that ID in the container: visits would double-count. */
  gtmId: "GTM-56MRBNTX",
  facebook: "https://www.facebook.com/profile.php?id=61591804792398",
};
