import { useCallback, useEffect, useState } from "react";
import "./App.css";
import {
  createItem,
  deleteItem,
  getItems,
  updateItem,
} from "./api/itemService";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const fetchItems = useCallback(async () => {
    const response = await getItems();
    return response.data;
  }, []);

  const refreshItems = async () => {
    try {
      setItems(await fetchItems());
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchItems()
      .then(setItems)
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, [fetchItems]);

  const handleCreateItem = async (event) => {
    event.preventDefault();

    try {
      await createItem({ name, description });
      setName("");
      setDescription("");
      await refreshItems();
    } catch (error) {
      console.error("Error creating item:", error);
    }
  };

  const handleUpdateItem = async (item) => {
    const newName = window.prompt("Enter new name:", item.name);
    const newDescription = window.prompt(
      "Enter new description:",
      item.description,
    );

    if (newName === null || newDescription === null) {
      return;
    }

    try {
      await updateItem(item.id, {
        name: newName,
        description: newDescription,
      });
      await refreshItems();
    } catch (error) {
      console.error("Error updating item:", error);
    }
  };

  const handleDeleteItem = async (itemId) => {
    try {
      await deleteItem(itemId);
      await refreshItems();
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  return (
    <section id="center">
      <h1>To Do List</h1>
      <form onSubmit={handleCreateItem}>
        <input
          type="text"
          placeholder="Add a new item name..."
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <input
          type="text"
          placeholder="Add a new item description..."
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
        <button type="submit" className="add-btn">
          Add Item
        </button>
      </form>

      <div>
        <h2>My Items</h2>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <div className="item-details">
                <p className="item-name">{item.name}</p>
                <p className="item-description">{item.description}</p>
              </div>
              <div className="button-group">
                <button type="button" onClick={() => handleUpdateItem(item)}>
                  Update
                </button>
                <button type="button" onClick={() => handleDeleteItem(item.id)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default App;
