import initialProducts from "../data/products";

const STORAGE_KEY = "codecraft-products";

const readProducts = () => {
  try {
    const savedProducts = localStorage.getItem(STORAGE_KEY);

    if (savedProducts !== null) {
      const parsedProducts = JSON.parse(savedProducts);

      if (Array.isArray(parsedProducts)) {
        return parsedProducts;
      }
    }

    return initialProducts;
  } catch (error) {
    console.error("Unable to load products:", error);
    return initialProducts;
  }
};

export const getProducts = async () => {
  return readProducts();
};

export const getProductById = async (id) => {
  const products = readProducts();

  return products.find(
    (product) => String(product.id) === String(id)
  ) || null;
};

export const saveProducts = (products) => {
  if (!Array.isArray(products)) {
    throw new Error("Products must be an array.");
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
};
