Shopify.queryParams = {};

// Preserve existing query parameters
if (location.search.length) {
  var params = location.search.substr(1).split("&");

  for (var i = 0; i < params.length; i++) {
    var keyValue = params[i].split("=");

    if (keyValue.length) {
      Shopify.queryParams[decodeURIComponent(keyValue[0])] = decodeURIComponent(
        keyValue[1]
      );
    }
  }
}

// Update sort_by query parameter on select change
document.querySelector("#sort-by").addEventListener("change", function (e) {
  var value = e.target.value;

  Shopify.queryParams.sort_by = value;
  location.search = new URLSearchParams(Shopify.queryParams).toString();
});

// Filter drawer
document.addEventListener("DOMContentLoaded", function () {
  const openBtn = document.getElementById("open-filters");
  const closeBtn = document.getElementById("close-filters");
  const drawer = document.getElementById("filter-drawer");
  const overlay = document.getElementById("filter-drawer-overlay");

  openBtn?.addEventListener("click", () => {
    drawer.classList.add("open");
    overlay.classList.add("show");
  });

  closeBtn?.addEventListener("click", () => {
    drawer.classList.remove("open");
    overlay.classList.remove("show");
  });

  overlay?.addEventListener("click", () => {
    drawer.classList.remove("open");
    overlay.classList.remove("show");
  });
});
// end

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const form = checkbox.closest("form") || document.createElement("form");
      const params = new URLSearchParams(window.location.search);

      document
        .querySelectorAll('input[type="checkbox"]:checked')
        .forEach((input) => {
          params.append(input.name, input.value);
        });

      // Redirect with new filters
      window.location.search = params.toString();
    });
  });
});
