let orders = JSON.parse(localStorage.getItem("burgerOrders")) || []
let orderCounter = Number.parseInt(localStorage.getItem("orderCounter")) || 1


const menuPrices = {
  "Burger": 22.00,
  "Salada": 24.00,
  "Bacon": 27.00,
  "Calabresa": 27.00,
  "Frango": 27.00,
  "Smash Cheddar": 30.00,
  "Big Smash": 35.00,
}


document.getElementById("productName").addEventListener("change", function () {
  const selectedProduct = this.value
  const priceInput = document.getElementById("price")

  if (selectedProduct && menuPrices[selectedProduct]) {
    priceInput.value = menuPrices[selectedProduct].toFixed(2)
  }
})

document.getElementById("orderForm").addEventListener("submit", function (e) {
  e.preventDefault()

  const productName = document.getElementById("productName").value
  const price = Number.parseFloat(document.getElementById("price").value)
  const waitTime = Number.parseInt(document.getElementById("waitTime").value)
  const customerName = document.getElementById("customerName").value

  const newOrder = {
    id: orderCounter++,
    productName,
    price,
    waitTime,
    customerName,
    timestamp: new Date().toLocaleString(),
  }

  orders.unshift(newOrder)
  saveOrders()
  displayOrders()

  
  this.reset()

  
  const submitBtn = document.querySelector(".submit-btn")
  const originalText = submitBtn.textContent
  submitBtn.textContent = "Pedido Adicionado!"
  submitBtn.style.background = "#28a745"

  setTimeout(() => {
    submitBtn.textContent = originalText
    submitBtn.style.background = "#ff6b35"
  }, 1500)
})

function saveOrders() {
  localStorage.setItem("burgerOrders", JSON.stringify(orders))
  localStorage.setItem("orderCounter", orderCounter.toString())
}

function displayOrders() {
  const ordersList = document.getElementById("ordersList")

  if (orders.length === 0) {
    ordersList.innerHTML = '<div class="no-orders">Nenhum pedido ainda. Adicione seu primeiro pedido!</div>'
    return
  }

  ordersList.innerHTML = orders
    .map(
      (order) => `
        <div class="order-card">
            <div class="order-header">
                <span class="order-number">Pedido #${order.id}</span>
                <span class="order-time">${order.timestamp}</span>
            </div>
            <h3 style="color: #2c1810; margin: 10px 0;">${order.productName}</h3>
            <p style="color: #666; margin-bottom: 15px;"><strong>Cliente:</strong> ${order.customerName}</p>
            <div class="order-details">
                <div class="detail-item">
                    <div class="detail-label">Preço</div>
                    <div class="detail-value price">$${order.price.toFixed(2)}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Tempo de espera</div>
                    <div class="detail-value wait-time">${order.waitTime} min</div>
                </div>
                <div class="detail-item">
                    <button onclick="removeOrder(${order.id})" style="background: #dc3545; color: white; border: none; padding: 8px 12px; border-radius: 4px; cursor: pointer; font-size: 12px;">Remove</button>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

function removeOrder(orderId) {
  orders = orders.filter((order) => order.id !== orderId)
  saveOrders()
  displayOrders()
}

function clearAllOrders() {
  if (orders.length === 0) return

  if (confirm("Tem certeza que deseja limpar todos os pedidos?.")) {
    orders = []
    orderCounter = 1
    saveOrders()
    displayOrders()
  }
}

// Initialize display
displayOrders()
