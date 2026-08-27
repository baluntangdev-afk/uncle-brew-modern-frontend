/** Public venue facts used for SEO and on-page clarity (match directory/listings where possible). */
export const venueFacts = {
  brand: "Uncle Brew Coffee",
  phoneDisplay: "0917 000 0000",
  phoneTel: "+639170000000",
  addressLine: "Cebu City, Cebu, Philippines",
  addressShort: "Cebu City, Cebu",
  priceLabel: "Specialty drinks",
  branchCount: 3,
  branchType: "Specialty coffee branches across Cebu",
  hoursDisplay: "7:00 AM - 10:00 PM daily",
  hoursNote: "Open daily for dine-in, takeaway, and delivery",
  amenities: [
    "Specialty espresso drinks",
    "Fresh pastries",
    "Free Wi-Fi",
    "Dine-in & takeaway",
    "Grab & foodpanda delivery",
  ],
  /** Replace with your live GrabFood store URL when ready. */
  delivery: {
    grab: {
      label: "Order on Grab",
      url: "https://food.grab.com/ph/en/search?keyword=Uncle%20Brew%20Coffee",
    },
    foodpanda: {
      label: "Order on foodpanda",
      url: "https://www.foodpanda.ph/restaurants/new?query=Uncle%20Brew",
    },
  },
  orderBlurb:
    "Delivery is available on Grab and foodpanda. Walk in anytime for dine-in or takeaway at our branches.",
  facebookUrl: "https://www.facebook.com/unclebrewcoffee",
  instagramUrl: "https://www.instagram.com/unclebrewcoffee/",
  locations: [
    {
      id: "main",
      name: "Uncle Brew Main Branch",
      city: "Cebu City",
      status: "Open",
      summary:
        "Flagship Uncle Brew Coffee in Cebu City, part of {branchesCount} branches across Cebu. Coffee, choco, milktea, and ice cream. Open {hoursLabel} with dine-in, takeaway, and Wi-Fi.",
      details: [
        "Part of {branchesCount} Uncle Brew branches across Cebu",
        "Full menu: coffee, choco, milktea, ice cream",
        "Hours: {hoursLabel}",
        "Espresso, cold brew, and signature blends",
        "Pastries, Wi-Fi, dine-in and takeaway",
        "Delivery via Grab and foodpanda",
      ],
    },
    {
      id: "minglanilla",
      name: "Uncle Brew Minglanilla",
      city: "Minglanilla, Cebu",
      status: "Open",
      summary:
        "Now open: Uncle Brew in Minglanilla, south Cebu. Same menu as our main branch. Order on Grab or foodpanda, or walk in.",
      details: [
        "Now open in Minglanilla",
        "South Cebu branch with full menu",
        "Hours: {hoursLabel}",
        "Delivery on Grab and foodpanda, or visit in person",
      ],
    },
    {
      id: "compostela",
      name: "Uncle Brew Compostela",
      city: "Compostela, Cebu",
      status: "Coming Soon",
      summary:
        "New Uncle Brew Coffee branch coming soon in Compostela, Cebu. Join the newsletter or follow Facebook/Instagram for opening announcements.",
      details: [
        "New branch coming soon",
        "Expanding Uncle Brew across Metro Cebu",
        "Notify-me updates on unclebrewcoffee.com",
        "Follow @unclebrewcoffee for launch news",
      ],
    },
  ],
} as const;
