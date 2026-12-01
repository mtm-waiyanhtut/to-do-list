import axios from "./axiosConfig";

function getItems() {
  return axios.get("/items");
}

function createItem(item) {
  return axios.post("/items/create", item);
}

function deleteItem(itemId) {
  return axios.delete(`/items/${itemId}`);
}

function updateItem(itemId, updatedItem) {
  return axios.put(`/items/${itemId}`, updatedItem);
}

export { getItems, createItem, deleteItem, updateItem };
