import p1_img from "./productimg/p1_img.jpg";
import p2_img from "./productimg/p2_img.jpg";
import p3_img from "./productimg/p3_img.jpg";
import p5_img from "./productimg/p5_img.jpg";

let data_product = [
  {
    id: 1,
    square_id: "TW001",
    name: "Camden Grey 60x60",
    desc: "Rectified 60x60cm Porcelain floor & Wall Tile",
    category: "tiles",
    sub_category: "floor tile",
    image: p1_img,
    new_price: 36.99,
    old_price: 42.99,
    box_size: 1.42,
    finish: "matt",
    r_rating: "r10",
  },
  {
    id: 2,
    square_id: "TW002",
    name: "Nocciola Liscio 60x60",
    desc: "Rectified 60x60cm Porcelain floor & Wall Tile",
    category: "tiles",
    sub_category: "floor tile",
    image: p2_img,
    new_price: 32.99,
    old_price: 42.00,
    box_size: 1.42,
    finish: "matt",
    r_rating: "R10"
  },
  {
    id: 3,
    square_id: "TW003",
    name: "Cemento Perla 60x60",
    desc: "Rectified 60x60cm Porcelain floor & Wall Tile",
    category: "tiles",
    sub_category: "floor tile",
    image: p3_img,
    new_price: 32.99,
    old_price: 42.00,
    box_size: 1.42,
    finish: "matt",
    r_rating: "R10"
  },
  {
    id: 5,
    square_id: "TW005",
    name: "Staturio Nova Gloss 60x60",
    desc: "Rectified 60x60cm Porcelain floor & Wall Tile",
    category: "tiles",
    sub_category: "floor tile",
    image: p5_img,
    new_price: 32.99,
    old_price: 42.00,
    box_size: 1.42,
    finish: "gloss",
    r_rating: "R10"
  },
];

export default data_product;
