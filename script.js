//Real-Time API Project Tasks
//Beginner Tasks
//Task 1
//Fetch all products from API and display:
//Product Image
//Title
//Price
//Task 2
//Add a loading message:
//Loading...
//before API data comes.
//Task 3
//If API fails:
//Error Fetching Data
//show inside UI.
//Task 4
//Use:
//slice()
//to limit:
//title → 20 letters
//description → 50 letters
//Task 5
//Add hover effect to product cards using CSS.
//Intermediate Tasks
//Task 6 — Search Feature
//Create a search bar.
//User types:
//shirt
//Only shirt products should appear.
//Task 7 — Category Filter
//Create category buttons:
//electronics
//jewelery
//men's clothing
//women's clothing
//When clicked → show only that category.
//Task 8 — Add To Cart
//Add button:
//Add To Cart
//When clicked:
//increase cart count
//store product inside array
//Task 9 — Remove From Cart
//Add remove button.
//When clicked:
//remove item from array
//update cart count
//Task 10 — Total Price
//Calculate total cart amount.
//Example:
//Total = $450
// 


 let allProducts = []
    let cart = []

    // Task 2 — loading
    document.querySelector('#status').innerText = 'Loading...'

    // Task 1 — fetch products
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        allProducts = data
        document.querySelector('#status').innerText = ''  // clear loading
        showProducts(allProducts)
      })
      // Task 3 — error
      .catch(() => {
        document.querySelector('#status').innerText = 'Error Fetching Data'
      })

    // Task 1 — show products
    function showProducts(list) {
      const grid = document.querySelector('#grid')
      grid.innerHTML = ''

      list.forEach((p, i) => {
        grid.innerHTML += `
          <div class="card" data-title="${p.title.toLowerCase()}" data-category="${p.category}">
            <img src="${p.image}" />
            <h4>${p.title.slice(0, 20)}</h4>
            <p>${p.description.slice(0, 50)}</p>
            <b>$${p.price}</b><br/>
            <button onclick="addToCart(${i})">Add To Cart</button>
          </div>
        `
      })
    }

    // Task 6 — search
    document.querySelector('#search').addEventListener('input', function() {
      const text = this.value.toLowerCase()
      document.querySelectorAll('.card').forEach(card => {
        if (card.dataset.title.includes(text)) {
          card.style.display = 'block'
        } else {
          card.style.display = ''
        }
      })
    })

    // Task 7 — category filter
    function filter(cat) {
      document.querySelectorAll('.card').forEach(card => {
        if (cat === 'all' || card.dataset.category === cat) {
          card.style.display = 'block'
        } else {
          card.style.display = 'none'
        }
      })
    }

    // Task 8 — add to cart
    function addToCart(index) {
      cart.push(allProducts[index])
      updateCart()
    }

    // Task 9 — remove from cart
    function removeFromCart(index) {
      cart.splice(index, 1)
      updateCart()
    }

    // Task 8, 9, 10 — update cart
    function updateCart() {
      // count
      document.querySelector('#count').innerText = cart.length

      // Task 10 — total
      let total = 0
      cart.forEach(item => total += (item.price))
      document.querySelector('#total').innerText = 'Total = $' + total.toFixed(2)

      // cart list
      const box = document.querySelector('#cart-box')
      box.innerHTML = '<h3>Cart Items</h3>'
      cart.forEach((item, i) => {
        box.innerHTML += `
          <div class="cart-item">
            ${item.title.slice(0, 20)} — $${item.price}
            <button onclick="removeFromCart(${i})">Remove</button>
          </div>
        `
      })
    }


