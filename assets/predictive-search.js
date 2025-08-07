// assets/predictive-search.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".search-form");
  const input = form.querySelector(".search-form__input");
  const results = form.querySelector(".search-form__results");

  let controller;

  // Debounce utility
  function debounce(fn, delay) {
    let timeout;
    return function (...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  async function handleInput(e) {
    const query = e.target.value.trim();
    if (!query) {
      results.hidden = true;
      results.innerHTML = "";
      return;
    }

    if (controller) controller.abort();
    controller = new AbortController();

    try {
      const res = await fetch(
        `/search/suggest?q=${encodeURIComponent(
          query
        )}&resources[type]=product&resources[limit]=10`,
        {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        }
      );
      const data = await res.json();
      const products = data.resources.results.products;

      if (products.length === 0) {
        results.innerHTML = "<p>No products found.</p>";
        results.hidden = false;
        return;
      }

      results.innerHTML = `
        <strong>Products</strong>
        <ul>
          ${products
            .map(
              (product) => `
            <li>
              <a href="${product.url}">
                <img src="${product.image}" alt="${product.title}" width="48" height="48" style="object-fit:cover;">
                <span>${product.title}</span>
                <span><strong>${product.price}</strong></span>
              </a>
            </li>
          `
            )
            .join("")}
        </ul>
      `;
      results.hidden = false;
    } catch (err) {
      if (err.name !== "AbortError") {
        results.innerHTML = "<p>Error loading results.</p>";
        results.hidden = false;
      }
    }
  }

  input.addEventListener("input", debounce(handleInput, 300));

  document.addEventListener("click", (e) => {
    if (!form.contains(e.target)) {
      results.hidden = true;
    }
  });
});
