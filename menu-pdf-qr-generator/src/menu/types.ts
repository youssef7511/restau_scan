export type DietaryTag = "vegetarian" | "vegan" | "spicy" | "glutenFree";

export type MenuItem = {
  name: string;
  description: string;
  price: number;
  tags?: DietaryTag[];
};

export type MenuCategory = {
  key: string;
  title: string;
  items: MenuItem[];
};

export type RestaurantInfo = {
  name: string;
  phone: string;
  address: string;
  hours: string;
  currencySymbol: string;
};

export type MenuDocument = {
  restaurant: RestaurantInfo;
  lastUpdatedISO: string;
  categories: MenuCategory[];
  footerNotes: string[];
};
