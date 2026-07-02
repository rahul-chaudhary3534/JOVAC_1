var cartItemsBox = document.querySelector('#cart-items');
var cartCount = document.querySelector('#cart-count');
var subtotalText = document.querySelector('#subtotal');
var shippingText = document.querySelector('#shipping');
var discountText = document.querySelector('#discount');
var totalText = document.querySelector('#total');

function getCart() {
  var cart = localStorage.getItem('cart');
  if (cart) {
    return JSON.parse(cart);
  }
  return [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
  var cart = getCart();
  var count = 0;

  for (var i = 0; i < cart.length; i++) {
    count = count + cart[i].quantity;
  }

  if (cartCount) {
    cartCount.textContent = count;
  }
}

function updateBill() {
  var cart = getCart();
  var subtotal = 0;

  for (var i = 0; i < cart.length; i++) {
    subtotal = subtotal + (cart[i].price * cart[i].quantity);
  }

  var shipping = 50;
  var discount = subtotal * 0.1;
  var total = subtotal + shipping - discount;

  if (subtotalText) {
    subtotalText.textContent = '₹' + subtotal.toFixed(2);
  }
  if (shippingText) {
    shippingText.textContent = '₹' + shipping.toFixed(2);
  }
  if (discountText) {
    discountText.textContent = '₹' + discount.toFixed(2);
  }
  if (totalText) {
    totalText.textContent = '₹' + total.toFixed(2);
  }
}

function showCartItems() {
  var cart = getCart();
  cartItemsBox.innerHTML = '';

  if (cart.length === 0) {
    cartItemsBox.innerHTML = '<p>Your cart is empty.</p>';
    updateBill();
    updateCartCount();
    return;
  }

  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    var row = document.createElement('div');
    row.className = 'cart-item';

    var image = document.createElement('img');
    image.src = item.thumbnail;
    image.alt = item.title;

    var title = document.createElement('h3');
    title.textContent = item.title;

    var price = document.createElement('p');
    price.textContent = 'Price: ₹' + item.price;

    var quantity = document.createElement('p');
    quantity.textContent = 'Quantity: ' + item.quantity;

    var increaseButton = document.createElement('button');
    increaseButton.textContent = '+';
    increaseButton.className = 'btn btn-small';
    increaseButton.addEventListener('click', function (id) {
      return function () {
        changeQuantity(id, 1);
      };
    }(item.id));

    var decreaseButton = document.createElement('button');
    decreaseButton.textContent = '-';
    decreaseButton.className = 'btn btn-small';
    decreaseButton.addEventListener('click', function (id) {
      return function () {
        changeQuantity(id, -1);
      };
    }(item.id));

    var removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.className = 'btn';
    removeButton.addEventListener('click', function (id) {
      return function () {
        removeItem(id);
      };
    }(item.id));

    row.appendChild(image);
    row.appendChild(title);
    row.appendChild(price);
    row.appendChild(quantity);
    row.appendChild(increaseButton);
    row.appendChild(decreaseButton);
    row.appendChild(removeButton);

    cartItemsBox.appendChild(row);
  }

  updateBill();
}

function changeQuantity(id, amount) {
  var cart = getCart();

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].quantity = cart[i].quantity + amount;

      if (cart[i].quantity <= 0) {
        cart.splice(i, 1);
      }
      break;
    }
  }

  saveCart(cart);
  showCartItems();
  updateCartCount();
}

function removeItem(id) {
  var cart = getCart();

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart.splice(i, 1);
      break;
    }
  }

  saveCart(cart);
  showCartItems();
  updateCartCount();
}

window.addEventListener('load', function () {
  updateCartCount();
  showCartItems();
});
