var detailsBox = document.querySelector('#product-details');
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

function showProduct(product) {
  detailsBox.innerHTML = '';

  var imageBox = document.createElement('div');
  imageBox.className = 'detail-image';

  var image = document.createElement('img');
  image.src = product.thumbnail;
  image.alt = product.title;

  var info = document.createElement('div');

  var title = document.createElement('h2');
  title.textContent = product.title;

  var description = document.createElement('p');
  description.textContent = product.description;

  var brand = document.createElement('p');
  brand.textContent = 'Brand: ' + product.brand;

  var category = document.createElement('p');
  category.textContent = 'Category: ' + product.category;

  var price = document.createElement('p');
  price.textContent = 'Price: ₹' + product.price;

  var discount = document.createElement('p');
  discount.textContent = 'Discount: ' + product.discountPercentage + '%';

  var rating = document.createElement('p');
  rating.textContent = 'Rating: ' + product.rating;

  var stock = document.createElement('p');
  stock.textContent = 'Stock: ' + product.stock;

  var button = document.createElement('button');
  button.textContent = 'Add to Cart';
  button.className = 'btn';
  button.addEventListener('click', function () {
    addToCart(product);
  });

  imageBox.appendChild(image);
  info.appendChild(title);
  info.appendChild(description);
  info.appendChild(brand);
  info.appendChild(category);
  info.appendChild(price);
  info.appendChild(discount);
  info.appendChild(rating);
  info.appendChild(stock);
  info.appendChild(button);

  detailsBox.appendChild(imageBox);
  detailsBox.appendChild(info);
}

function getProductId() {
  var params = new URLSearchParams(window.location.search);
  return params.get('id');
}

function loadProduct() {
  var id = getProductId();

  if (!id) {
    detailsBox.innerHTML = '<p>No product selected.</p>';
    return;
  }

  fetch('https://dummyjson.com/products/' + id)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      showProduct(data);
    })
    .catch(function (error) {
      detailsBox.innerHTML = '<p>Product details could not be loaded.</p>';
      console.log(error);
    });
}

window.addEventListener('load', function () {
  updateCartCount();
  loadProduct();
});
