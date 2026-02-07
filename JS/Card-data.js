class Card {
  constructor(image, title, text, price, buttonText, buttonLink, type) {
    this.image = image;
    this.title = title;
    this.text = text;
    this.price = price
    this.buttonText = buttonText;
    this.buttonLink = buttonLink;
    this.type = type;
  }

  createCard() {
    const col = document.createElement("div");
    col.className = "col-lg-4 col-md-6 col-sm-12";
;

    col.innerHTML = `
      <div class="card shadow h-100">
        <img class="card-img-top" src="${this.image}" alt="${this.title}" height="">
        <div class="card-body d-flex justify-content-center flex-column">
          <h5 class="card-title">${this.title}</h5>
          <p class="card-text">${this.text}</p>
          <h6 class="text-danger fw-bold mb-3">Rs ${this.price} pkr</h6>
          <a href="${this.buttonLink}" class="btn btn-info text-white shadow postion-absolute bottom-0">
            ${this.buttonText}
          </a>
        </div>
      </div>
    `;

    return col;
  }
}


const products = [
  new Card(
    "/Assets/3 piece suit.jpg",
    "3 Piece Suit",
    "Premium quality winter suit for men.",
    5500,
    "AddToCart",
    "#",
    "Suit"
  ),
  new Card(
    "/Assets/Black Leather Jacket.jpg",
    "Stylish Leather Jacket",
    "Comfortable and warm Jacket for daily wear.",
    5200,
    "AddToCart",
    "#",
    "Jackets"
  ),
  new Card(
    "/Assets/Blue polo.jpg",
    "Blue Polo Shirt",
    "High-quality Shirt for Summer season.",
    1200,
    "AddToCart",
    "#",
    "Polo"
  ),
  new Card(
    "/Assets/Black And Blue Tuxedo.jpg",
    "Black And Blue Tuxedo",
    "High-qualility Stylish Tuxedo Suit",
    25000,
    "AddToCart",
    "#",
    "Tuxedo"
  ),
  new Card(
    "/Assets/Grey SUit.jpg",
    "Grey Suit",
    "High-qualility Stylish Tuxedo Suit",
    7500,
    "AddToCart",
    "#",
    "Suit"
  ),
  new Card(
    "/Assets/Maroon Ruxedo.jpg",
    "Maroon Tuxedo",
    "High-qualility Stylish Tuxedo Suit",
    20000,
    "AddToCart",
    "#",
    "Tuxedo"
  ),
  new Card(
    "/Assets/black Polo.webp",
    "Black Polo",
    "High-qualility Stylish Polo Shirt",
    2000,
    "AddToCart",
    "#",
    "Polo"
  ),
   new Card(
    "/Assets/black Shirt.jpg",
    "Black Shirt",
    "High-qualility Stylish Polo Shirt",
    1800,
    "AddToCart",
    "#",
    "Shirt"
  ),
   new Card(
    "/Assets/beige trouser.jpg",
    "Beige Trouser",
    "High-qualility Stylish Trouser",
    2000,
    "AddToCart",
    "#",
    "Trouser"
  ),
   new Card(
    "/Assets/beige jeans.jpg",
    "Beige Jeans",
    "High-qualility Stylish Jeans Pants",
    2000,
    "AddToCart",
    "#",
    "Jeans"
  ),
   new Card(
    "/Assets/Black Tuxedo.jpg",
    "Black Tuxeoo",
    "High-qualility Stylish Tuxedo Suit",
    30000,
    "AddToCart",
    "#",
    "Tuxedo"
  ),
   new Card(
    "/Assets/Blue Jacket.jpg",
    "Blue Jacket",
    "High-qualility Stylish Jeans Pants",
    2000,
    "AddToCart",
    "#",
    "Jacket"
  ),
   new Card(
    "/Assets/Black Suit.jpg",
    "Black Suit",
    "High-qualility Stylish Jeans Pants",
    4500,
    "AddToCart",
    "#",
    "Suit"
  ),
  new Card(
    "/Assets/White Polo.jpg",
    "Black Suit",
    "High-qualility Stylish Jeans Pants",
    4500,
    "AddToCart",
    "#",
    "Polo"
  ),
  new Card(
    "/Assets/Black Suit.jpg",
    "Black Suit",
    "High-qualility Stylish Jeans Pants",
    4500,
    "AddToCart",
    "#",
    "Suit"
  ),
  
];

const cardContainer = document.getElementById("cardContainer");
const typeSelect = document.getElementById("typeOfCloth");
const pageButtons = document.querySelectorAll(".page-btn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const itemsPerPage = 6;
let currentPage = 1;
let filteredProducts = [...products];

function renderProducts() {
  cardContainer.innerHTML = "";

  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;

  const pageProducts = filteredProducts.slice(start, end);

  pageProducts.forEach(card => {
    cardContainer.appendChild(card.createCard());
  });

  updateActiveButton();
}

function updateActiveButton() {
  pageButtons.forEach((btn, index) => {
    btn.classList.toggle("active", index + 1 === currentPage);
  });
}

pageButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    currentPage = index + 1;
    renderProducts();
  });
});

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderProducts();
  }
});
nextBtn.addEventListener("click", () => {
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    renderProducts();
  }
});

typeSelect.addEventListener("change", () => {
  const selectedType = typeSelect.value;

  filteredProducts = products.filter(product =>
    product.type === selectedType
  );

  currentPage = 1; 
  renderProducts();
});

renderProducts();
