document.getElementById("orderForm").addEventListener("submit", function(e){
    // Show thank-you message without blocking Formspree
    document.getElementById("thankYouMessage").style.display = "block";
    document.getElementById("orderForm").style.display = "none";
});
