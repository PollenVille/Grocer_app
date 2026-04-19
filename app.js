// list of inventory from .txt file
//  Temp until data base is implemented
console.log('app.js loaded')

/**async searchItem
 * fetch (searchedItem)
 * if not null 
 * return text
 * else
 * return null (error)
 */

async function searchItem(searchedItem){
    searched = await fetch(`http://localhost:3000/api/allProducts/search?name=${searchedItem}`);

    if (!searched) {
        return null;
    } else {
        return await searched.json();
    }
}

/**
 * Reimplement cart
 * total must update with item
 * item count can not exceed quantity
 */


const cart = new Map();

function addToCart(item, price, maxQuantity) {
    /**inlcude price, maxQuantity 
     * currentQuantity = 0
     * if currentQuantity > maxQuantity (maxQuantity = result.quantity)
     * alert user of quantity
     * return
     * else
     * quantity + 1
    */
    
    // get current item count in cart else assign 0
    const currentQuantity = cart.get(item)?.quantity || 0;

    if (currentQuantity >= maxQuantity) {
        alert(`Max quantity reached`);
        return
    } else {
        cart.set(item, {
            quantity: currentQuantity + 1,
            price: price
        });
    }

}


function renderCart() {
// Render cart with updated totals and counts

    const cartItems = document.getElementById("items");
    const cartTotal = document.getElementById("total");

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, name) => {
        
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartItems.innerHTML += `
        <li>${name} - ${item.quantity}</li>
        <li>${itemTotal}<li>`;
    });
    cartTotal.textContent = `${total}`;

}

function renderItemCard(result) {
    productGrid.innerHTML = `
        <div class="product-card">
            <p class="product-name">${result.name}</p>
            <p class="product-quantity">${result.quantity}</p>
            <p class-"product-part">${result.price}</p>
            <button id="addCart-btn">Add to cart</button>
        </div>  
        `;
}

async function runSearch(searchedItem) {
    productGrid.innerHTML = '';
    
    if (searchedItem === '') {
        return;
    }

    const result = await searchItem(searchedItem);

    if (result) {
        renderItemCard(result);
     
        const addToCartBtn = document.getElementById("addCart-btn");
        addToCartBtn.addEventListener('click', () => {
                addToCart(result.name, result.price, result.quantity);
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

