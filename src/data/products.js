
import greenDesignPlatesImage from "../assets/green design plates.webp";
import greenPlatesImage from "../assets/greenplates.webp";
import leafPlatesImage from "../assets/leafsplates.webp";

const products = [
  {
    id: 1,
    name: "6 Inch Paper Plates",
    category: "Round Plates",
    price: 40,
    image: greenDesignPlatesImage,
    description: "Premium quality disposable paper plates",
    stock: 100
  },
  {
    id: 2,
    name: "8 Inch Paper Plates",
    category: "Round Plates",
    price: 60,
    image: greenPlatesImage,
    description: "Strong and durable paper plates",
    stock: 100
  },
  {
    id: 3,
    name: "10 Inch Paper Plates",
    category: "Round Plates",
    price: 90,
    image: leafPlatesImage,
    description: "Large size disposable paper plates",
    stock: 100
  },
   {
    id: 4,
    name: "Compartment Plates",
    category: "Compartment Plates",
    price: 120,
    originalPrice: 150,
    image:greenPlatesImage,
    description: "Multi-section plates for meals.",
    stock: 80
  },
  {
    id: 5,
    name: "Square Paper Plates",
    category: "Square Plates",
    price: 100,
    originalPrice: 125,
    image: greenPlatesImage,
    description: "Premium square disposable plates.",
    stock: 80
  },
  {
    id: 6,
    name: "Premium Paper Plates",
    category: "Premium Plates",
    price: 150,
    originalPrice: 180,
    image: leafPlatesImage,
    description: "High quality premium disposable plates.",
    stock: 50
  }
];

export default products;
