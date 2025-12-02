const data = [
  {
    id: 1,
    title: "The Ultimate Google Ads Training Course",
    image: "/assets/Bell.png",
    cost: "$100",
    name: "by Jerome Bell",
    tag: "Marketing",
    category: "marketing",
  },
  {
    id: 2,
    title: "Product Management Fundamentals",
    image: "/assets/McKinney.png",
    cost: "$480",
    name: "by Marvin McKinney",
    tag: "Management",
    category: "management",
  },
  {
    id: 3,
    title: "HR Management and Analytics",
    image: "/assets/Li.png",
    cost: "$200",
    name: "by Leslie Alexander Li",
    tag: "HR & Recruting",
    category: "hr",
  },
  {
    id: 4,
    title: "Brand Management & PR Communications",
    image: "/assets/Watson.png",
    cost: "$530",
    name: "by Kristin Watson",
    tag: "Marketing",
    category: "marketing",
  },
  {
    id: 5,
    title: "Graphic Design Basic",
    image: "/assets/Hawkins.png",
    cost: "$500",
    name: "by Guy Hawkins",
    tag: "Design",
    category: "design",
  },
  {
    id: 6,
    title: "Business Development Management",
    image: "/assets/Russel.png",
    cost: "$400",
    name: "by Dianne Russell",
    tag: "Management",
    category: "management",
  },
  {
    id: 7,
    title: "Highload Software Architecture",
    image: "/assets/Simmons.png",
    cost: "$600",
    name: "by Brooklyn Simmons",
    tag: "Development",
    category: "development",
  },
  {
    id: 8,
    title: "Human Resources – Selection and Recruitment",
    image: "/assets/Murphy.png",
    cost: "$150",
    name: "by Kathryn Murphy",
    tag: "HR & Recruting",
    category: "hr",
  },
  {
    id: 9,
    title: "User Experience. Human-centered Design",
    image: "/assets/Fisher.png",
    cost: "$240",
    name: "by Cody Fisher",
    tag: "Design",
    category: "design",
  },
];

let currentCategory = "all";
let searchQuery = "";
let visibleCount = 6;
const cardsPerLoad = 6;

const cardsGrid = document.querySelector(".cards__grid");
const filterButtons = document.querySelectorAll(".filter-button");
const searchInput = document.querySelector(".search-form__input");
const loadMoreButton = document.querySelector(".more-button");

const buttonOriginalTexts = {
  all: "All",
  marketing: "Marketing",
  management: "Management",
  hr: "HR & Recruting",
  design: "Design",
  development: "Development",
};

function initializeFilterButtons() {
  filterButtons.forEach((button) => {
    const filterType = button.dataset.filter;
    const originalText = buttonOriginalTexts[filterType];

    const buttonContent = document.createElement("span");
    buttonContent.className = "filter-button__content";

    const textSpan = document.createElement("span");
    textSpan.className = "filter-button__text";
    textSpan.textContent = originalText;

    const countSpan = document.createElement("span");
    countSpan.className = "filter-button__count";
    countSpan.textContent = "0";

    buttonContent.appendChild(textSpan);
    buttonContent.appendChild(countSpan);
    button.innerHTML = "";
    button.appendChild(buttonContent);
  });
}

function updateFilterCounts() {
  const totalCounts = {
    all: data.length,
    marketing: 0,
    management: 0,
    hr: 0,
    design: 0,
    development: 0,
  };

  const filteredCounts = {
    all: 0,
    marketing: 0,
    management: 0,
    hr: 0,
    design: 0,
    development: 0,
  };

  data.forEach((item) => {
    if (item.category in totalCounts) {
      totalCounts[item.category]++;
    }

    const searchMatch = item.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    if (searchMatch) {
      filteredCounts.all++;
      if (item.category in filteredCounts) {
        filteredCounts[item.category]++;
      }
    }
  });
  filterButtons.forEach((button) => {
    const filterType = button.dataset.filter;
    const countSpan = button.querySelector(".filter-button__count");

    const count = searchQuery
      ? filteredCounts[filterType]
      : totalCounts[filterType];

    if (countSpan) {
      countSpan.textContent = count;

      if (count === 0) {
        countSpan.style.display = "none";
      } else {
        countSpan.style.display = "inline";
      }
    }
  });
}

function getTagColorClass(category) {
  switch (category) {
    case "marketing":
      return "card__tag--marketing";
    case "management":
      return "card__tag--management";
    case "hr":
      return "card__tag--hr";
    case "design":
      return "card__tag--design";
    case "development":
      return "card__tag--development";
    default:
      return "";
  }
}

function renderCards(items) {
  const template = document.getElementById("card-template").content;

  cardsGrid.innerHTML = "";

  if (items.length === 0) {
    cardsGrid.innerHTML =
      '<p style="grid-column: 1/-1; text-align: center; color: #787A80; padding: 40px;">No courses found matching your criteria.</p>';
    loadMoreButton.style.display = "none";
    return;
  }

  const itemsToShow = items.slice(0, visibleCount);

  itemsToShow.forEach((item) => {
    const cardFragment = template.cloneNode(true);

    const img = cardFragment.querySelector(".card__image");
    const tag = cardFragment.querySelector(".card__tag");
    const title = cardFragment.querySelector(".card__title");
    const cost = cardFragment.querySelector(".card__price");
    const author = cardFragment.querySelector(".card__author");

    img.src = item.image;
    img.alt = item.title;

    tag.textContent = item.tag;
    tag.classList.add(getTagColorClass(item.category));

    title.textContent = item.title;
    cost.textContent = item.cost;
    author.textContent = item.name;

    cardsGrid.appendChild(cardFragment);
  });

  if (items.length > visibleCount) {
    loadMoreButton.style.display = "flex";
  } else {
    loadMoreButton.style.display = "none";
  }
}

function filterData() {
  const filtered = data.filter((item) => {
    const categoryMatch =
      currentCategory === "all" || item.category === currentCategory;
    const searchMatch = item.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });

  if (searchQuery || currentCategory !== "all") {
    visibleCount = cardsPerLoad;
  }

  renderCards(filtered);
  updateFilterCounts();
}

initializeFilterButtons();

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("filter-button--active"));
    btn.classList.add("filter-button--active");

    currentCategory = btn.dataset.filter;
    filterData();
  });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  filterData();
});

loadMoreButton.addEventListener("click", () => {
  visibleCount += cardsPerLoad;
  filterData();
});

updateFilterCounts();
renderCards(data);
