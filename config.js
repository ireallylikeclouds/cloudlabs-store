// Store settings. This is the only file you need to change to go live.
// Leave a value as "" until you have it: the site shows a clear placeholder instead.
window.STORE = {
  // Shop name.
  name: "CloudLabs",

  // Your support email, shown on the Support page and in the footer.
  email: "cloud@cloudlabs.quest",

  // Prices shown on the site. Set the same prices on Payhip.
  currency: "US$",

  products: {
    "retro-shader-pack": {
      price: "12.99",
      // Payhip product key: the code at the end of the product's Payhip link,
      // e.g. https://payhip.com/b/AbC1 -> "AbC1"
      payhip: "20BtM",
      // Your itch.io page for this pack (optional), e.g. https://yourname.itch.io/retro-shader-pack
      itch: ""
    },
    "survival-building-kit": {
      price: "19.99",
      payhip: "e9wnO",
      itch: ""
    }
  }
};
