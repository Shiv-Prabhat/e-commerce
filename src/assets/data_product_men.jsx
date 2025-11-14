
import p40_img from '../assets/all_images/p40_img.avif';
import p41_img from '../assets/all_images/p41_img.avif'; // <-- check if this file exists
import p42_img from '../assets/all_images/p42_img.avif';
import p20_img from '../assets/all_images/p20_img.avif';

let data_product_men = [
  {
    id: 40,
    name: "Hoodie",
    category: "men",
    image: p40_img,
    new_price: 449.0,
    old_price: 599.0,
  },
  {
    id: 41,
    name: "Jeans",
    category: "men",
    image: p41_img,
    new_price: 479.0,
    old_price: 699.0,
  },
  {
    id: 42,
    name: "T-shirt",
    category: "men",
    image: p42_img,
    new_price: 130.0,
    old_price: 249.0,
  },
  {
    id: 20,
    name: "Jacket",
    category: "men",
    image: p20_img,
    new_price: 499.0,
    old_price: 699.0,
  },
];

export default data_product_men;
