const db = require('../config/db');

const addProduct = async (name, category, prize) => {
  try {
    const [result] = await db.query(
      "INSERT INTO product (name, category, prize) VALUES (?, ?, ?)",
      [name, category, prize]
    );
    return result.insertId;
  } catch (error) {
    console.error("Error inserting product:", error);
    throw error;
  }
};
const getProduct = async () => {
  try {
    const [result] = await db.query("SELECT * FROM `product`");
    return result;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};
const deleteById = async (id) => {
  const [result] = await db.execute("DELETE FROM product WHERE id = ?", [id]);
  return result;
};
const getProductById = async (id) => {
  const [result] = await db.execute("SELECT * FROM product WHERE id = ?", [id]);
  return result[0]; // return the first (and only) matching product
};


const updateProduct = async (id, product) => {
  const { name, category, prize } = product;

  if (!id || !name || !category || !prize) {
    throw new Error("Missing fields for update");
  }
  const [result] = await db.execute(
    "UPDATE product SET name = ?, category = ?, prize = ? WHERE id = ?",
    [name, category, prize, id]
  );

  return result;
};
const search= async (key) => {
  const [rows] = await db.query(
    "SELECT * FROM product WHERE name LIKE ? OR category LIKE ?",
    [`%${key}%`, `%${key}%`]
  );
  return rows;
}

module.exports = {
  addProduct, getProduct, deleteById, getProductById, updateProduct, search
};