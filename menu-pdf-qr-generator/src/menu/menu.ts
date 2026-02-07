import type { MenuDocument } from "./types.js";

export const menu: MenuDocument = {
  restaurant: {
    name: "Saffron & Stone",
    phone: "+1 (555) 014-2233",
    address: "12 Market Lane, Downtown",
    hours: "Mon–Sun 11:00–22:30",
    currencySymbol: "$"
  },
  lastUpdatedISO: "2026-02-07",
  categories: [
    {
      key: "appetizers",
      title: "Appetizers",
      items: [
        {
          name: "Charred Lemon Hummus",
          description: "Smoky chickpea hummus, olive oil, paprika, warm pita.",
          price: 7.5,
          tags: ["vegetarian"]
        },
        {
          name: "Crispy Calamari",
          description: "Lightly fried, citrus aioli, herb salad.",
          price: 11.0
        },
        {
          name: "Harissa Shrimp Skewers",
          description: "Grilled shrimp, harissa glaze, pickled onions.",
          price: 12.5,
          tags: ["spicy", "glutenFree"]
        }
      ]
    },
    {
      key: "mains",
      title: "Main Courses",
      items: [
        {
          name: "Saffron Chicken Tagine",
          description: "Apricot, toasted almonds, couscous, preserved lemon.",
          price: 19.0
        },
        {
          name: "Wild Mushroom Risotto",
          description: "Creamy arborio rice, parmesan, thyme oil.",
          price: 18.0,
          tags: ["vegetarian", "glutenFree"]
        },
        {
          name: "Seared Salmon",
          description: "Herb butter, roasted potatoes, seasonal greens.",
          price: 22.0,
          tags: ["glutenFree"]
        }
      ]
    },
    {
      key: "desserts",
      title: "Desserts",
      items: [
        {
          name: "Dark Chocolate Torte",
          description: "Ganache, sea salt, berry coulis.",
          price: 8.0,
          tags: ["glutenFree"]
        },
        {
          name: "Vanilla Bean Panna Cotta",
          description: "Honey, toasted pistachio.",
          price: 7.0,
          tags: ["glutenFree"]
        }
      ]
    },
    {
      key: "drinks",
      title: "Drinks",
      items: [
        {
          name: "Mint Lemonade",
          description: "Fresh lemon, mint, lightly sweetened.",
          price: 4.5,
          tags: ["vegan", "glutenFree"]
        },
        {
          name: "Sparkling Water",
          description: "Chilled, lime wedge.",
          price: 3.5,
          tags: ["vegan", "glutenFree"]
        },
        {
          name: "House Iced Tea",
          description: "Black tea, orange, cinnamon.",
          price: 4.0,
          tags: ["vegan", "glutenFree"]
        }
      ]
    }
  ],
  footerNotes: [
    "Please tell us about allergies before ordering.",
    "Ask about vegetarian/vegan options.",
    "We accept: Visa, MasterCard, AMEX, Cash"
  ]
};
