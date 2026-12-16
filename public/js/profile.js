const bannerSelect = document.querySelector('#profile-banner');
const profileBanner = document.querySelector('.name-banner');

if (bannerSelect && profileBanner) {
  bannerSelect.addEventListener('change', () => {
    const selectedBanner = bannerSelect.selectedOptions[0];

    if (selectedBanner.dataset.colorStart && selectedBanner.dataset.colorEnd) {
      profileBanner.style.setProperty('--banner-color-start', selectedBanner.dataset.colorStart);
      profileBanner.style.setProperty('--banner-color-end', selectedBanner.dataset.colorEnd);
    }
  });
}

const slammerSection = document.querySelector('.slammers[data-sprite-api="true"]');

if (slammerSection) {
  fetch('/api/v1/slammers/sprites', { headers: { accept: 'application/json' } })
    .then((response) => {
      if (!response.ok) {
        throw new Error('Unable to load Pokémon sprites');
      }
      return response.json();
    })
    .then(({ data }) => {
      const spritesByName = new Map(data.map(({ name, svgUrl, color, types }) => [name, { svgUrl, color, types }]));
      slammerSection.querySelectorAll('img[data-pokemon-name]').forEach((image) => {
        const sprite = spritesByName.get(image.dataset.pokemonName);
        if (sprite?.svgUrl) {
          image.src = sprite.svgUrl;
        }
        if (sprite?.color) {
          image.closest('.slammer-card, .slammer-slot')?.style.setProperty('--slammer-color', sprite.color);
        }
      });
      slammerSection.querySelectorAll('.pokemon-types[data-pokemon-name]').forEach((container) => {
        const sprite = spritesByName.get(container.dataset.pokemonName);
        if (!sprite?.types?.length) {
          return;
        }

        container.replaceChildren(
          ...sprite.types.map(({ name, iconUrl }) => {
            const icon = document.createElement('img');
            icon.src = iconUrl;
            icon.alt = `${name} type`;
            icon.title = `${name} type`;
            icon.className = 'pokemon-type-icon';
            icon.loading = 'lazy';
            icon.decoding = 'async';
            return icon;
          }),
        );
      });
    })
    .catch(() => {
      // Leave the sprite blank when the API is unavailable.
    });
}

// Banner Purchases
const bannerPurchaseModalButton = document.getElementById("banner-purchase-button");
const bannerPurchaseModal = document.getElementById("banner-purchase-modal");
const closePurchaseModal = document.getElementById("close-banner-purchase");
const bannerPurchaseContent = document.getElementById("banner-purchase-content");

// Purchase Buttons
const bannerPurchaseButton1 = document.getElementById("banner1");
const bannerPurchaseButton2 = document.getElementById("banner2");
const bannerPurchaseButton3 = document.getElementById("banner3");

bannerPurchaseModalButton.onclick = function() {
  bannerPurchaseModal.style.display = "block";
  bannerPurchaseModal.style.zIndex = "1000"; // Ensure the modal is on top
};


closePurchaseModal.onclick = function() {
    bannerPurchaseModal.style.display = "none";
    bannerPurchaseModal.style.zIndex = "1"; // Reset z-index when closing
};

window.onclick = function(event) {
    if (event.target == bannerPurchaseModal) {
        bannerPurchaseModal.style.display = "none";
        bannerPurchaseModal.style.zIndex = "1"; // Reset z-index when closing
    }
};

bannerPurchaseButton1.onclick = function() {
  console.log("Purchase Banner 1")
}

bannerPurchaseButton2.onclick = function() {
  console.log("Purchase Banner 2")
}

bannerPurchaseButton3.onclick = function() {
  console.log("Purchase Banner 3")
}
