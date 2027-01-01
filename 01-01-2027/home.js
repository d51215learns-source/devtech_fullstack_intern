// 1. Get the buttons and menu from the HTML using their simple IDs
const menuButton = document.getElementById("menu-button");
const closeMenuButton = document.getElementById("close-menu-button");
const sideMenu = document.getElementById("side-menu");
const locationCard = document.getElementById("location-card");
const locationStatus = document.getElementById("location-status");
const findFoodButton = document.getElementById("find-food-button");

// 2. Open the side menu when you click the ☰ button
menuButton.addEventListener("click", function () {
  sideMenu.classList.add("open");
});

// 3. Close the side menu when you click the ✕ button
closeMenuButton.addEventListener("click", function () {
  sideMenu.classList.remove("open");
});

// 4. What happens when you click the location box
locationCard.addEventListener("click", function () {
  locationStatus.textContent = "Getting your location...";

  // Check if the browser supports GPS location
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      function () {
        locationStatus.textContent = "Location found! Ready to show messes near you.";
      },
      function () {
        locationStatus.textContent = "Location permission denied. You can search by area instead.";
      }
    );
  } else {
    locationStatus.textContent = "Your browser does not support location.";
  }
});

// 5. Go to the next page when clicking the orange button
findFoodButton.addEventListener("click", function () {
  window.location.href = "find-food.html";
});