export interface Dish {
  id: string;
  name: string;
  price: number;
  description: string;
  tags: string[];
  imageUrl: string;
  arEmbedUrl: string;
}

export const dishes: Dish[] = [
  {
    id: "1",
    name: "Truffle Butter Wagyu Ribeye",
    price: 125.00,
    description: "A5 Japanese Wagyu ribeye, pan-seared to perfection with a rich black truffle butter crust. Served with a side of pomme purée and charred asparagus.",
    tags: ["Gluten-Free", "Chef's Special", "Premium"],
    imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    arEmbedUrl: "/ar-placeholder.html",
  },
  {
    id: "2",
    name: "Pan-Seared Hokkaido Scallops",
    price: 48.00,
    description: "Jumbo scallops sourced directly from Hokkaido, seared with a caramelized crust. Served over a sweet corn velouté with crispy pancetta dust.",
    tags: ["Seafood", "Pescatarian", "Appetizer"],
    imageUrl: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    arEmbedUrl: "/ar-placeholder.html",
  },
  {
    id: "3",
    name: "Decadent Valrhona Chocolate Lava Cake",
    price: 24.00,
    description: "Warm, molten dark chocolate cake made from 70% Guanaja Valrhona chocolate. Accompanied by Tahitian vanilla bean gelato and gold leaf flakes.",
    tags: ["Dessert", "Vegetarian", "Signature"],
    imageUrl: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    arEmbedUrl: "/ar-placeholder.html",
  }
];
