// Function to fill the form when a product is selected
function addToOrder(productName) {
    document.getElementById('selectedProduct').value = productName;
    document.getElementById('order').scrollIntoView({behavior: 'smooth'});
}

// Handle Form Submission
document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const client = document.getElementById('clientName').value;
    const item = document.getElementById('selectedProduct').value;
    
    if(!item) {
        alert("Please select a product from the catalog first.");
        return;
    }

    alert(Thank you, ${client}! Your order for ${item} has been received. Our team will contact you shortly.);
    this.reset();
});