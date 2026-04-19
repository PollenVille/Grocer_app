// list of inventory from .txt file
//  Temp until data base is implemented
console.log('app.js loaded')

const inventoryList = ["Spinach", "Radishes", "Broccoli", "Peas", "Cranberries", "Broccoli",
    "Potatoes", "Cucumbers", "Radishes", "Cranberries", "Peaches", "Zucchini",
    "Potatoes", "Cranberries", "Cantaloupe", "Beets", "Cauliflower", "Cranberries",
    "Peas", "Zucchini", "Peas", "Onions", "Potatoes", "Cauliflower", "Spinach",
    "Radishes", "Onions", "Zucchini", "Cranberries", "Peaches", "Yams", "Zucchini",
    "Apples", "Cucumbers", "Broccoli", "Cranberries", "Beets", "Peas", "Cauliflower",
    "Potatoes", "Cauliflower", "Celery", "Cranberries", "Limes", "Cranberries",
    "Broccoli", "Spinach", "Broccoli", "Garlic", "Cauliflower", "Pumpkins", "Celery",
    "Peas", "Potatoes", "Yams", "Zucchini", "Cranberries", "Cantaloupe", "Zucchini",
    "Pumpkins", "Cauliflower", "Yams", "Pears", "Peaches", "Apples", "Zucchini",
    "Cranberries", "Zucchini", "Garlic", "Broccoli", "Garlic", "Onions", "Spinach",
    "Cucumbers", "Cucumbers", "Garlic", "Spinach", "Peaches", "Cucumbers", "Broccoli",
    "Zucchini", "Peas", "Celery", "Cucumbers", "Celery", "Yams", "Garlic", "Cucumbers",
    "Peas", "Beets", "Yams", "Peas", "Apples", "Peaches", "Garlic", "Celery",
    "Garlic", "Cucumbers", "Garlic", "Apples", "Celery", "Zucchini", "Cucumbers", "Onions"];


// Tranfer the data until a map with item quantity.
// create new map
// loop through list and increment count
// check if null
// if null, assign to zero
// if not null,

// for (let i = 0; i < inventoryList.length(); i++){
//     let item = inventoryList[i];

//     inventory.set(item, if (inventoryList.get(item) > 0) {
//     inventoryList.get(item) + 1
// } else {
//     return 0
// })
// }
const inventory = new Map();

for (let i = 0; i < inventoryList.length; i++){
    let item = inventoryList[i];
    // Add item to map
    // Check item for value
    // If inventoryList.get(item) != null
    // increase count by 1
    // else inventoryList.get(item)  = 0
    // inventoryList.get(item) + 1
    inventory.set(item, (inventory.get(item) || 0) + 1);
    console.log(item);
    
}

console.log(inventory.size);

// if (inventoryList.get(item) > 0) {
//     return inventoryList.get(item) + 1
// } else {
//     return 0
// }


// Search fuction
// function to search the map for the item
// if found return value
// else null

function searchItem(searchedItem) {
    console.log(searchedItem);
    if (inventory.has(searchedItem)) {
        return { name: searchedItem, quantity: inventory.get(searchedItem) };
    }
    return null;
}


const cart = new Map();

function addToCart(item) {
    cart.set(item, (cart.get(item) || 0) + 1);
}


function renderCart() {
    const cartItems = document.getElementById("items");
    const cartTotal = document.getElementById("total");

    cartItems.innerHTML = '';

    cart.forEach((quantity, name) => {
        cartItems.innerHTML += `
        <li>${name} - ${quantity}</li>`;
    });

    cartTotal.textContent = '$0.00';

}



function renderItemCard(result) {
    productGrid.innerHTML = `
        <div class="product-card">
            <p class="product-name">${result.name}</p>
            <p class="product-quantity">${result.quantity}</p>
            <button id="addCart-btn">Add to cart</button>
        </div>  
        `;
}





function runSearch(searchedItem) {
    productGrid.innerHTML = '';
    
    if (searchedItem === '') {
        return;
    }

    const result = searchItem(searchedItem);

    if (result) {
        renderItemCard(result);
        // const addToCartBtn = document.getElementById('addCart-btn');
        // addToCartBtn.addEventListener('click', () => {
        //     let itemQuantity = result.quantity;
        //     if (itemQuantity > 0) {
        //         cart.set(searchedItem, (cart.get(searchedItem) || 0) + 1);
        //         result.quantity - 1;
        //         renderCart();
        //         productGrid.innerHTML = `
        // <div class="product-card">
        //     <p class="product-name">${result.name}</p>
        //     <p class="product-quantity">${result.quantity}</p>
        //     <button id="addCart-btn">Add to cart</button>
        // </div>`;
        //     } else {

        //     }
            
        // })
        const addToCartBtn = document.getElementById("addCart-btn");
        addToCartBtn.addEventListener('click', () => {
                addToCart(result.name);
                renderCart();
            });

    } else {
        productGrid.innerHTML = `<p>No results found.</p>`;
    }
}


// link html to js
const searchInput = document.getElementById('fsearch');
const productGrid = document.getElementById('productGrid');

const searchBtn = document.getElementById('fsearch-btn')

searchBtn.addEventListener('click', () => {
    runSearch(searchInput.value);
});


// implement cart





// Adding event listener to get a reaction from inputs

// });