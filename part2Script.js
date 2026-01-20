// Get the orders from the local storage
const rawData = JSON.parse(localStorage.getItem('userOrders'));

// Change the orders format to fit the API format
// https://stackoverflow.com/questions/39462733/map-over-an-object-and-change-one-properties-value-using-native-js
const transactions = rawData.map(order => ({
    date: order.Date,
    item: order.ProductName,
    price: parseFloat(order.Price)
}));

// Send to the API our orders from transactions
fetch('https://yael-ex-client-side-2026a-197579115104.me-west1.run.app/get-recommendations?api-key=afGre4Eerf223432AXE&lang=he', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json; charset=UTF-8',
    },
    body: JSON.stringify({ transactions: transactions })
})
    .then(response => response.json())
    .then(data => {
        document.getElementById('recommendations').innerHTML = data.recommendations;;
    })
    .catch(error => console.error('התקבלה שגיאה:', error));