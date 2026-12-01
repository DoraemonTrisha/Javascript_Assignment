const products = [
  {
    id: 1,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 799,
    stock: 25,
    rating: 4.3,
    isActive: true,
    tags: ["wireless", "office"],
    seller: { name: "TechHub", city: "Kolkata" },
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: 3499,
    stock: 8,
    rating: 4.7,
    isActive: true,
    tags: ["gaming", "rgb"],
    seller: { name: "KeyWorld", city: "Mumbai" },
  },
  {
    id: 3,
    name: "Running Shoes",
    category: "Fashion",
    price: 2599,
    stock: 40,
    rating: 4.1,
    isActive: true,
    tags: ["sports", "shoes"],
    seller: { name: "FitStep", city: "Delhi" },
  },
  {
    id: 4,
    name: "Cotton T-Shirt",
    category: "Fashion",
    price: 499,
    stock: 120,
    rating: 3.9,
    isActive: true,
    tags: ["casual", "cotton"],
    seller: { name: "UrbanWear", city: "Kolkata" },
  },
  {
    id: 5,
    name: "Steel Water Bottle",
    category: "Home",
    price: 649,
    stock: 0,
    rating: 4.5,
    isActive: false,
    tags: ["fitness", "steel"],
    seller: { name: "HomeNest", city: "Pune" },
  },
  {
    id: 6,
    name: "Desk Lamp",
    category: "Home",
    price: 1199,
    stock: 15,
    rating: 4.0,
    isActive: true,
    tags: ["office", "light"],
    seller: { name: "HomeNest", city: "Pune" },
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 1999,
    stock: 5,
    rating: 4.6,
    isActive: true,
    tags: ["wireless", "music"],
    seller: { name: "TechHub", city: "Kolkata" },
  },
  {
    id: 8,
    name: "Yoga Mat",
    category: "Sports",
    price: 899,
    stock: 32,
    rating: 4.2,
    isActive: true,
    tags: ["fitness", "yoga"],
    seller: { name: "FitStep", city: "Delhi" },
  },
  {
    id: 9,
    name: "Backpack",
    category: "Fashion",
    price: 1499,
    stock: 18,
    rating: 4.4,
    isActive: true,
    tags: ["travel", "casual"],
    seller: { name: "UrbanWear", city: "Kolkata" },
  },
  {
    id: 10,
    name: "Notebook Pack",
    category: "Stationery",
    price: 249,
    stock: 200,
    rating: 3.8,
    isActive: true,
    tags: ["office", "paper"],
    seller: { name: "PaperPlus", city: "Chennai" },
  },
  {
    id: 11,
    name: "Gaming Headset",
    category: "Electronics",
    price: 2999,
    stock: 3,
    rating: 4.8,
    isActive: false,
    tags: ["gaming", "wireless"],
    seller: { name: "KeyWorld", city: "Mumbai" },
  },
  {
    id: 12,
    name: "Dumbbell Set",
    category: "Sports",
    price: 3999,
    stock: 10,
    rating: 4.5,
    isActive: true,
    tags: ["fitness", "strength"],
    seller: { name: "FitStep", city: "Delhi" },
  },
];

let filteredData = products
  .filter((items) => items.isActive === true)
  .map((item) => item.name);
console.log(filteredData);

let totalInventoryPrice = products.reduce((total, item) => {
  return total + item.price * item.stock;
}, 0);
console.log(totalInventoryPrice);

let highestRating = products.reduce((highest, item) => {
  return item.rating > highest.rating ? item : highest;
});

console.log(`${highestRating.name} has a rating of ${highestRating.rating}`);

let sortedProducts = [...products].sort((a, b) => {
  return b.price - a.price;
});
console.log("Sorted Products: ", sortedProducts);
console.log("Original Products: ", products);

let groupedProducts = products.reduce((acc, item) => {
  if (!acc[item.category]) {
    acc[item.category] = [];
  }
  acc[item.category].push(item);
  return acc;
}, {});
console.log(groupedProducts);

let categoryAverage = products.reduce((acc, item) => {
  if (!acc[item.category]) {
    acc[item.category] = {
      totalPrice: 0,
      count: 0,
    };
  }
  acc[item.category].totalPrice += item.price;
  acc[item.category].count++;
  return acc;
}, {});

let result = Object.keys(categoryAverage).map((category) => ({
  category: category,
  averagePrice: (
    categoryAverage[category].totalPrice / categoryAverage[category].count
  ).toFixed(2),
}));

console.table(result);


products.forEach(({name, seller:{city}}) => {
    console.log(`${name} is brought from ${city}`) ;
});

const allPrice = products.every((item) => {
    return item.price > 0;
});
console.log("Products having price greater than 0", allPrice);

const isOutOfStock = products.some((item) => {
    return item.stock === 0;
});
console.log("Products out of stock", isOutOfStock);

let uniqueTags = [...new Set(products.flatMap((items) => items.tags))];
console.log(uniqueTags);

let discountedProducts = products.map((item) => ({
     ...item,
    discountedPrice:Math.round(item.price * 0.9)
}));
console.log(discountedProducts);
console.log("-----------------------");
console.log(products);
console.log("------------------------");

