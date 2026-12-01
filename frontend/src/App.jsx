import './App.css'
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
   const [items, setItems] = useState([]);
 useEffect(() => {
   axios.get('http://127.0.0.1:5000/items')
     .then(response => {
       setItems(response.data);
     })
     .catch(error => {
       console.error('Error fetching data:', error);
     });
 }, []);

  return (
    <>
      <section id="center">
        <div>
          <h1>To Do List</h1>
        </div>
        <input type="text" placeholder="Add a new item name..." />
        <input type="text" placeholder="Add a new item description..." />
        <button
          type="button"
          className="counter"
          onClick={() => {
            const nameInput = document.querySelector('input[placeholder="Add a new item name..."]');
            const descriptionInput = document.querySelector('input[placeholder="Add a new item description..."]');  
            const newItem = { name: nameInput.value, description: descriptionInput.value };
            axios.post('http://127.0.0.1:5000/items/create', newItem)
              .then(response => {
                console.log('Item created:', response.data);
                // Refresh the item list or update the state accordingly
              })
              .catch(error => {
                console.error('Error creating item:', error);
              });
          }}
        >
          Add Item
        </button>
        <div>
          <h1>Items</h1>
          <ul>
            {items.map(item => (
              <li key={item.id}>
                <strong>{item.name}</strong>: {item.description}
              </li>
            ))}
          </ul>
        </div>
        
      </section>
    </>
  )
}

export default App