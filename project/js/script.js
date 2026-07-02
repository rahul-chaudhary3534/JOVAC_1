var productList = document.querySelector('#product-list');
var cartCount = document.querySelector('#cart-count');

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

function addToCart(product) {
  var cart = getCart();
  var found = false;

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === product.id) {
      cart[i].quantity = cart[i].quantity + 1;
      found = true;
      break;
    }
  }

  if (!found) {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      quantity: 1
    });
  }

  saveCart(cart);
  updateCartCount();
  alert('Product added to cart');
}

function showProducts(products) {
  productList.innerHTML = '';

  for (var i = 0; i < products.length; i++) {
    var product = products[i];
    var card = document.createElement('div');
    card.className = 'product-card';

    var image = document.createElement('img');
    image.src = product.thumbnail;
    image.alt = product.title;

    var title = document.createElement('h3');
    title.textContent = product.title;

    var brand = document.createElement('p');
    brand.textContent = 'Brand: ' + product.brand;

    var category = document.createElement('p');
    category.textContent = 'Category: ' + product.category;

    var price = document.createElement('p');
    price.textContent = 'Price: ₹' + product.price;

    var rating = document.createElement('p');
    rating.textContent = 'Rating: ' + product.rating;

    var viewButton = document.createElement('button');
    viewButton.textContent = 'View Details';
    viewButton.className = 'btn btn-secondary';
    viewButton.addEventListener('click', function (id) {
      return function () {
        window.location.href = 'product.html?id=' + id;
      };
    }(product.id));

    var addButton = document.createElement('button');
    addButton.textContent = 'Add to Cart';
    addButton.className = 'btn';
    addButton.addEventListener('click', function (item) {
      return function () {
        addToCart(item);
      };
    }(product));

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(brand);
    card.appendChild(category);
    card.appendChild(price);
    card.appendChild(rating);
    card.appendChild(viewButton);
    card.appendChild(addButton);

    productList.appendChild(card);
  }
}

function loadProducts() {
  fetch('https://dummyjson.com/products?limit=194')
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      showProducts(data.products);
    })
    .catch(function (error) {
      productList.innerHTML = '<p>Could not load products.</p>';
      console.log(error);
    });
}

window.addEventListener('load', function () {
  updateCartCount();
  loadProducts();
});
