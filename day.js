// Day 1: Output
console.log("Submission loaded");

// Day 2: Variables
const repoName = "devtech_fullstack_intern";
let internName = "Intern";
var isLoggedIn = false;

// Day 3: Data Types
const cardPadding = "16px";
const maxWidth = 960;
let hasSubmitButton = true;
let selectedRole;
let activeStudent = null;

// Day 4: Operators
const tableMarks = [30, 25, 29];
const marksTotal = tableMarks[0] + tableMarks[1] + tableMarks[2];
const mrp = 2999;
const offerPrice = 1499;
const discount = mrp - offerPrice;
const isEligible = marksTotal >= 40 && discount > 0;

// Day 5: Conditionals
let grade;
if (marksTotal >= 75) {
  grade = "Distinction";
} else if (marksTotal >= 40) {
  grade = "Pass";
} else {
  grade = "Fail";
}

// Day 6: Switch
const sectionCount = document.querySelectorAll("section").length;
let sectionLabel;
switch (sectionCount) {
  case 6:
    sectionLabel = "Standard sections";
    break;
  case 7:
    sectionLabel = "Full submission sections";
    break;
  default:
    sectionLabel = "Custom sections";
}

// Day 7: Loops
const navLinks = document.querySelectorAll("header nav a");
for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].dataset.navIndex = i + 1;
}

let rowIndex = 0;
const tableRows = document.querySelectorAll("#tables tbody tr");
while (rowIndex < tableRows.length) {
  rowIndex++;
}

let checkCount = 0;
do {
  checkCount++;
} while (checkCount < 1);

// Day 8: Functions
function setInternName(name) {
  const nameEl = document.getElementById("name");
  if (nameEl) {
    nameEl.textContent = name;
  }
}

// Day 9: Parameters, Return & Scope
function calculateTotal(values) {
  let sum = 0;
  for (let i = 0; i < values.length; i++) {
    sum += values[i];
  }
  return sum;
}
const verifiedTotal = calculateTotal(tableMarks);

// Day 10: Arrays
const sectionIds = ["headings", "formatting", "links", "lists", "tables", "store-product", "form-info"];
const productTitle = document.querySelector(".product h3")?.textContent || "Wireless Headphones";

// Day 11: Array Methods
const cartItems = [];
cartItems.push(productTitle);
const hasProduct = cartItems.includes(productTitle);
const activeRoleInput = document.querySelector('input[name="role"]:checked');
const selectedRoles = [activeRoleInput ? activeRoleInput.value : "fe"];
selectedRoles.unshift("intern");
selectedRoles.shift();

// Day 12: Strings
const rawFooter = document.querySelector("footer p")?.textContent || repoName;
const cleanFooter = rawFooter.trim().toLowerCase();
const shortTitle = document.title.toUpperCase().slice(0, 10);

// Wire existing DOM controls
const loginBtn = document.getElementById("login_btn");
const logoutBtn = document.getElementById("logout_btn");
const cartBtn = document.getElementById("cart_btn");
const formEl = document.querySelector("#form-info form");

if (loginBtn) {
  loginBtn.addEventListener("click", () => {
    isLoggedIn = true;
    setInternName(internName);
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    isLoggedIn = false;
    setInternName("Guest");
  });
}

if (cartBtn) {
  cartBtn.addEventListener("click", () => {
    cartItems.push(productTitle);
    console.log(cartItems.length, hasProduct, verifiedTotal, grade, sectionLabel, cleanFooter, shortTitle);
  });
}

if (formEl) {
  formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const fname = document.getElementById("fname")?.value.trim() || internName;
    internName = fname;
    setInternName(internName);
  });
}