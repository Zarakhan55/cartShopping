let cart = [];

//  Add item
function addItem(name, price) {
    const found = cart.find((item) => item.name === name);

    if (found) {
        found.qty++;
    } else {
        cart.push({ name: name, price: price, qty: 1 });
    }
}

// Remove item
function removeItem(name) {
    cart = cart.filter((item) => item.name !== name);
}

// 3. Change quantity
function changeQty(name, qty) {
    const found = cart.find((item) => item.name === name);

    if (found) {
        found.qty = qty;
    }
}

// 4. Total bill
function getTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

// Test
addItem('Pen', 20);
addItem('Bag', 800);
changeQty('Bag', 3);
console.log(getTotal()); 

removeItem('Pen');
console.log(getTotal()); 