const products = [
  {
    id: 1,
    category: "tv",
    make: "Samsung",
    model: 'QLED 4K Q80C 65"',
    price: 1299,
    images: [
      "https://img.mvideo.ru/Big/400434046bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Pdb/400741426b.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400413647bb.jpg?fmt=avif"
    ],
    isSpecialOffer: true,
    brand: "Samsung"
  },
  {
    id: 2,
    category: "tv",
    make: "LG",
    model: 'OLED C3 55"',
    price: 1499,
    images: [
      "https://img.mvideo.ru/Big/400266477bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400434046bb.jpg?fmt=avif"
    ],
    brand: "LG"
  },
  {
    id: 3,
    category: "tv",
    make: "Sony",
    model: 'Bravia XR A80L 65"',
    price: 1899,
    images: [
      "https://img.mvideo.ru/Pdb/400741426b.jpg?fmt=avif"
    ],
    isSpecialOffer: true,
    brand: "Sony"
  },
  {
    id: 4,
    category: "tv",
    make: "Samsung",
    model: 'Neo QLED 8K QN900C 75"',
    price: 3499,
    images: [
      "https://img.mvideo.ru/Big/400413647bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400266477bb.jpg?fmt=avif"
    ],
    brand: "Samsung"
  },
  {
    id: 5,
    category: "tv",
    make: "TCL",
    model: '6-Series 4K 55"',
    price: 649,
    images: [
      "https://img.mvideo.ru/Big/400434046bb.jpg?fmt=avif"
    ],
    brand: "TCL"
  },
  {
    id: 6,
    category: "tv",
    make: "Hisense",
    model: 'U8K Mini-LED 65"',
    price: 899,
    images: [
      "https://img.mvideo.ru/Pdb/400741426b.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400413647bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400266477bb.jpg?fmt=avif"
    ],
    isSpecialOffer: true,
    brand: "Hisense"
  },
  {
    id: 7,
    category: "tv",
    make: "LG",
    model: 'NanoCell 75" 4K',
    price: 799,
    images: [
      "https://img.mvideo.ru/Big/400434046bb.jpg?fmt=avif"
    ],
    brand: "LG"
  },
  {
    id: 8,
    category: "tv",
    make: "Sony",
    model: 'X90L 4K 55"',
    price: 999,
    images: [
      "https://img.mvideo.ru/Big/400266477bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Pdb/400741426b.jpg?fmt=avif"
    ],
    brand: "Sony"
  },
  {
    id: 9,
    category: "phone",
    make: "Apple",
    model: "iPhone 15 Pro Max",
    price: 1199,
    images: [
      "https://img.mvideo.ru/Big/400413647bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400434046bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400266477bb.jpg?fmt=avif"
    ],
    isSpecialOffer: true,
    brand: "Apple"
  },
  {
    id: 10,
    category: "phone",
    make: "Samsung",
    model: "Galaxy S24 Ultra",
    price: 1299,
    images: [
      "https://img.mvideo.ru/Pdb/400741426b.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400434046bb.jpg?fmt=avif"
    ],
    brand: "Samsung"
  },
  {
    id: 11,
    category: "phone",
    make: "Google",
    model: "Pixel 8 Pro",
    price: 999,
    images: [
      "https://img.mvideo.ru/Big/400266477bb.jpg?fmt=avif"
    ],
    brand: "Google"
  },
  {
    id: 12,
    category: "phone",
    make: "OnePlus",
    model: "12 Pro",
    price: 899,
    images: [
      "https://img.mvideo.ru/Big/400413647bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Pdb/400741426b.jpg?fmt=avif"
    ],
    isSpecialOffer: true,
    brand: "OnePlus"
  },
  {
    id: 13,
    category: "phone",
    make: "Apple",
    model: "iPhone 15",
    price: 899,
    images: [
      "https://img.mvideo.ru/Big/400434046bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400266477bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400413647bb.jpg?fmt=avif"
    ],
    brand: "Apple"
  },
  {
    id: 14,
    category: "phone",
    make: "Samsung",
    model: "Galaxy Z Fold 5",
    price: 1799,
    images: [
      "https://img.mvideo.ru/Pdb/400741426b.jpg?fmt=avif"
    ],
    brand: "Samsung"
  },
  {
    id: 15,
    category: "phone",
    make: "Xiaomi",
    model: "14 Pro",
    price: 799,
    images: [
      "https://img.mvideo.ru/Big/400434046bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400413647bb.jpg?fmt=avif"
    ],
    brand: "Xiaomi"
  },
  {
    id: 16,
    category: "phone",
    make: "Google",
    model: "Pixel 8",
    price: 699,
    images: [
      "https://img.mvideo.ru/Big/400266477bb.jpg?fmt=avif"
    ],
    isSpecialOffer: true,
    brand: "Google"
  },
  {
    id: 17,
    category: "laptop",
    make: "Apple",
    model: 'MacBook Pro 16" M3 Max',
    price: 3499,
    images: [
      "https://img.mvideo.ru/Big/400434046bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Pdb/400741426b.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400413647bb.jpg?fmt=avif"
    ],
    isSpecialOffer: true,
    brand: "Apple"
  },
  {
    id: 18,
    category: "laptop",
    make: "Dell",
    model: "XPS 15 9530",
    price: 1899,
    images: [
      "https://img.mvideo.ru/Big/400266477bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400434046bb.jpg?fmt=avif"
    ],
    brand: "Dell"
  },
  {
    id: 19,
    category: "laptop",
    make: "Lenovo",
    model: "ThinkPad X1 Carbon Gen 11",
    price: 1699,
    images: [
      "https://img.mvideo.ru/Pdb/400741426b.jpg?fmt=avif"
    ],
    brand: "Lenovo"
  },
  {
    id: 20,
    category: "laptop",
    make: "HP",
    model: 'Spectre x360 14"',
    price: 1499,
    images: [
      "https://img.mvideo.ru/Big/400413647bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400266477bb.jpg?fmt=avif"
    ],
    brand: "HP"
  },
  {
    id: 21,
    category: "laptop",
    make: "Apple",
    model: 'MacBook Air 15" M3',
    price: 1299,
    images: [
      "https://img.mvideo.ru/Big/400434046bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Pdb/400741426b.jpg?fmt=avif"
    ],
    isSpecialOffer: true,
    brand: "Apple"
  },
  {
    id: 22,
    category: "laptop",
    make: "ASUS",
    model: "ROG Zephyrus G14",
    price: 1599,
    images: [
      "https://img.mvideo.ru/Big/400413647bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400266477bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400434046bb.jpg?fmt=avif"
    ],
    brand: "ASUS"
  },
  {
    id: 23,
    category: "laptop",
    make: "Microsoft",
    model: "Surface Laptop 5",
    price: 1299,
    images: [
      "https://img.mvideo.ru/Pdb/400741426b.jpg?fmt=avif"
    ],
    brand: "Microsoft"
  },
  {
    id: 24,
    category: "laptop",
    make: "Acer",
    model: "Swift X 14",
    price: 899,
    images: [
      "https://img.mvideo.ru/Big/400434046bb.jpg?fmt=avif",
      "https://img.mvideo.ru/Big/400413647bb.jpg?fmt=avif"
    ],
    isSpecialOffer: true,
    brand: "Acer"
  }
];

export default products;