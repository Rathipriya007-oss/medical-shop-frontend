function calculateTotal() {
  const price = parseFloat(document.getElementById('price')?.value) || 0;
  const quantity = parseFloat(document.getElementById('quantity')?.value) || 0;
  const totalField = document.getElementById('total');

  if (totalField) {
    totalField.value = totalField && price && quantity ? (price * quantity).toFixed(2) : '';
  }
}

function generateBill() {
  const customerName = document.getElementById('customerName')?.value.trim();
  const medicineName = document.getElementById('medicineName')?.value.trim();
  const price = document.getElementById('price')?.value.trim();
  const quantity = document.getElementById('quantity')?.value.trim();
  const total = document.getElementById('total')?.value.trim();
  const preview = document.getElementById('billPreview');

  if (!preview) return;

  if (!customerName || !medicineName || !price || !quantity || !total) {
    alert('Please fill all billing fields.');
    return;
  }

  preview.innerHTML = `
    <h3>Bill Preview</h3>
    <p><strong>Customer Name:</strong> ${customerName}</p>
    <p><strong>Medicine Name:</strong> ${medicineName}</p>
    <p><strong>Price:</strong> ₹${price}</p>
    <p><strong>Quantity:</strong> ${quantity}</p>
    <p><strong>Total Amount:</strong> ₹${total}</p>
    <button onclick="window.print()">Print Bill</button>
  `;
}

function showLoginMessage() {
  const username = document.getElementById('username')?.value.trim();
  const password = document.getElementById('password')?.value.trim();
  const message = document.getElementById('loginMessage');

  if (!message) return;

  if (username && password) {
    message.textContent = 'Frontend login UI is working. Backend can be connected later.';
  } else {
    message.textContent = 'Please enter username and password.';
  }
}
