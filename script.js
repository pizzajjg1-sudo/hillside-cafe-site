// Centralized site content so menu sections and other content stay easy to update.
const reviews = [
  {
    quote:
      "Super cozy neighborhood bar/restaurant with great food, service and perfect for watching the game.",
    author: "Renee Tomasi",
    rating: 5,
  },
  {
    quote:
      "Super friendly staff… the owner was very welcoming. The corned beef Reuben was delicious.",
    author: "Keith Henderson",
    rating: 5,
  },
  {
    quote:
      "The staff was more than exceptional… I have never had a better grinder.",
    author: "Jesse Starface",
    rating: 5,
  },
];

const menuSections = [
  {
    title: "Smoked & Hoagies",
    items: [
      { name: "Smoked Brisket w/ Sweet Fries", price: "$17.75" },
      { name: "Philly Steak", price: "$18.00" },
      { name: "Panini Chimi Steak", price: "$16.75" },
      { name: "Chelo’s Chicken Sandwich", price: "$16.00" },
      { name: "Burrata Bomb", price: "$16.75" },
      { name: "Boom Boom Po’Boy", price: "$15.50" },
    ],
  },
  {
    title: "Picnic Plates",
    items: [
      { name: "Deluxe Bacon Cheeseburger", price: "$18.75" },
      { name: "Bacon Shrimp Stack", price: "$18.50" },
      { name: "Cheddar Melt Burger", price: "$16.25" },
    ],
  },
  {
    title: "Soups & Salads",
    items: [
      { name: "Caesar Salad", price: "$11.00" },
      { name: "Tomato Bisque", price: "$7.00" },
    ],
  },
  {
    title: "Munchies",
    items: [
      { name: "Wings", price: "$13.50" },
      { name: "Pizza", price: "$14.75" },
      { name: "Mozzarella Triangles", price: "$12.00" },
      { name: "Chicken Tenders w/ Fries", price: "$14.00" },
    ],
  },
  {
    title: "Desserts",
    items: [
      { name: "Tres Leches", price: "$7.00" },
      { name: "Chocolate Mousse", price: "$9.00" },
      { name: "Flan", price: "$6.00" },
    ],
  },
  {
    title: "Drinks (Non-Alcoholic)",
    items: [
      { name: "Coffee", price: "$2.00" },
      { name: "Espresso", price: "$3.00" },
      { name: "Lemonade", price: "$5.00" },
    ],
  },
];

const weeklySpecials = [
  {
    icon: "🌮",
    title: "Taco Tuesday",
    description: "Midweek flavor with tacos worth making a regular habit out of.",
  },
  {
    icon: "🥩",
    title: "Thursday Steak Night",
    description: "A hearty pub-night favorite built for bigger appetites.",
  },
  {
    icon: "🐟",
    title: "Fish Friday",
    description: "Classic Friday fish special with cozy neighborhood energy.",
  },
  {
    icon: "☀️",
    title: "Sunday Breakfast & $7 Specials",
    description: "Start the day easy with breakfast and rotating seven-dollar deals.",
  },
];

const socialLinks = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/",
    label: "Hillside Neighborhood Cafe and Pub",
    icon: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.2 21v-8h2.7l.4-3.1h-3.1V8c0-.9.2-1.6 1.5-1.6H16V3.6c-.6-.1-1.4-.2-2.4-.2-2.4 0-4 1.5-4 4.2v2.3H7v3.1h2.5v8h3.7Z"/>
      </svg>`,
  },
  {
    name: "Instagram",
    url: "#",
    label: "Instagram coming soon",
    icon: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2.2A2.8 2.8 0 0 0 4.2 7v10A2.8 2.8 0 0 0 7 19.8h10a2.8 2.8 0 0 0 2.8-2.8V7A2.8 2.8 0 0 0 17 4.2H7Zm11 1.6a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2.2A2.8 2.8 0 1 0 12 14.8 2.8 2.8 0 0 0 12 9.2Z"/>
      </svg>`,
  },
];

const hours = [
  { day: "Monday–Thursday", time: "12 PM – 1 AM" },
  { day: "Friday–Saturday", time: "12 PM – 1:30 AM" },
  { day: "Sunday", time: "9 AM – 1 AM" },
];

const renderStars = (count) => "★".repeat(count) + "☆".repeat(5 - count);

// Populate the testimonial cards.
const reviewGrid = document.querySelector("#review-grid");
reviewGrid.innerHTML = reviews
  .map(
    (review) => `
      <article class="review-card reveal">
        <div class="review-stars" aria-label="${review.rating} out of 5 stars">${renderStars(
          review.rating
        )}</div>
        <p>“${review.quote}”</p>
        <p class="review-author">— ${review.author}</p>
      </article>
    `
  )
  .join("");

// Populate the organized menu categories.
const menuGrid = document.querySelector("#menu-grid");
menuGrid.innerHTML = menuSections
  .map(
    (section) => `
      <article class="menu-category reveal">
        <h3>${section.title}</h3>
        <div class="menu-list">
          ${section.items
            .map(
              (item) => `
                <div class="menu-item">
                  <strong>${item.name}</strong>
                  <span>${item.price}</span>
                </div>
              `
            )
            .join("")}
        </div>
      </article>
    `
  )
  .join("");

// Populate the weekly specials cards.
const specialsGrid = document.querySelector("#specials-grid");
specialsGrid.innerHTML = weeklySpecials
  .map(
    (special) => `
      <article class="special-card reveal">
        <div class="special-icon" aria-hidden="true">${special.icon}</div>
        <h3>${special.title}</h3>
        <p>${special.description}</p>
      </article>
    `
  )
  .join("");

// Populate social links.
const socialLinksContainer = document.querySelector("#social-links");
socialLinksContainer.innerHTML = socialLinks
  .map(
    (link) => `
      <a class="social-link" href="${link.url}" ${
        link.url.startsWith("http") ? 'target="_blank" rel="noreferrer"' : ""
      }>
        ${link.icon}
        <span>${link.name}: ${link.label}</span>
      </a>
    `
  )
  .join("");

// Populate operating hours.
const hoursList = document.querySelector("#hours-list");
hoursList.innerHTML = hours
  .map(
    (entry) => `
      <li>
        <strong>${entry.day}</strong><br />
        <span>${entry.time}</span>
      </li>
    `
  )
  .join("");

// Mobile navigation toggle behavior.
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("nav-open", isOpen);
});

document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  });
});

// Subtle reveal animations for sections and cards.
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
  }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

// Prevent form submission in this static demo.
document.querySelector(".contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
});
