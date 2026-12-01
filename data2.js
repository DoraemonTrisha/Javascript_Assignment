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

let updatedProducts = products.map((item) =>
  item.id === 7 ? { ...item, stock: item.stock - 1 } : item,
);

console.log(updatedProducts);

let topRatedProducts = products
  .filter((item) => item.isActive === true)
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 3)
  .map((item) => item.name);
  console.log(topRatedProducts);
  console.table(topRatedProducts);

let removeById = (array, id) => {
    let existing = array.some((item) => item.id === id);
    if(!existing){
        throw new Error(`Product with id - ${id} doesn't exists`)
    }
    return array.filter((item) => item.id !== id);
} 
let latestUpdatedProducts = removeById(products, 5);
console.log(latestUpdatedProducts); 

async function FetchProducts(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(products)
        },500)
    })
}

async function displayProducts(){
    try{
        let data = await FetchProducts();
        let lowstock = data.filter((item) => item.stock < 10);
        console.log("Products with stock less than 10", lowstock);
    }catch(error){
        console.log("Error: ", error.message);
    }
}
displayProducts();

async function fetchProductsWithError(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject(new Error("Failed to fetch products"))
        },500)
    })
}

async function displayProductsWithError(){
    try{
        let data = await fetchProductsWithError();
        console.log(data);
    }catch(error){
        console.log("Error", error.message);
    }
}
displayProductsWithError();