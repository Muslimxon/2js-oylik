const productsContainer = document.querySelector('.fetch--products');

fetch('https://dummyjson.com/products')
    .then(res => res.json())
    .then(data => {
        const allProducts = data.products;

        const foodData = allProducts.slice(0, 6);
        
        const drinkData = allProducts.slice(6, 9);

        productsContainer.innerHTML = '';

        productsContainer.innerHTML += '<h2>Food</h2><div class="product-row" id="food-row"></div>';
        const foodRow = document.getElementById('food-row');
        foodData.forEach(item => {
            foodRow.innerHTML += createCard(item);
        });

        productsContainer.innerHTML += '<h2>Drinks</h2><div class="product-row" id="drink-row"></div>';
        const drinkRow = document.getElementById('drink-row');
        drinkData.forEach(item => {
            drinkRow.innerHTML += createCard(item);
        });
    })
    .catch(err => console.log("Xatolik:", err));

function createCard(item) {
    return `
        <div class="card">
            <div class="img-box">
                <img src="${item.thumbnail}" alt="">
            </div>
            <h3 class="text">${item.title}</h3>
            <p class="price">$${item.price}</p>
        </div>
    `;
}

const tableBody = document.getElementById('orders-table-body');

fetch('https://dummyjson.com/products?limit=8')
  .then(response => response.json())
  .then(data => {
    tableBody.innerHTML = '';

    data.products.forEach((product, index) => {
      const row = document.createElement('tr');

      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${product.title}</td>
        <td>${product.stock}</td>
        <td>14 Feb 2021</td>
        <td>$${product.price}</td>
        <td>$${product.price}</td>
      `;

      tableBody.appendChild(row);
    });
  })
  .catch(() => {
    tableBody.innerHTML = `
      <tr>
        <td colspan="6">Failed to load data</td>
      </tr>
    `;
  });

fetch('https://dummyjson.com/user')
    .then(res => res.json())
    .then(data => {
        const users = data.users.slice(0,10);
        customerTableBody.innerHTML = '';

        users.map((user) => {
            const row = document.createElement('tr');
            row.style.height = "112px"
            
            row.innerHTML = `
                <td>XXX${user.id}</td>
                <td>${user.firstName} ${user.lastName}</td>
                <td>1 February 2021</td>
                <td>12</td>
                <td>
                    americano (10); latte (8); cappuccino (14); macchiato (1); vanilla latte (5)
                    <br><span style="color: #5541D7; font-weight: bold; cursor: pointer;">See Detail</span>
                </td>
                <td>$490.51</td>
            `;
            
            customerTableBody.appendChild(row);
        });
    })
    .catch(err => console.log("Xatolik:", err));
