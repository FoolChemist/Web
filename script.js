const menuToggle = document.querySelector('#menuToggle');
const navLinks = document.querySelector('#navLinks');
const year = document.querySelector('#year');
const filterButtons = document.querySelectorAll('.filter');
const hobbyCards = document.querySelectorAll('.hobby-card');

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');

    const selected = button.dataset.filter;

    hobbyCards.forEach((card) => {
      const shouldShow = selected === 'all' || card.dataset.category === selected;
      card.classList.toggle('hidden', !shouldShow);
    });
  });
});

const carouselTrack = document.querySelector(".carousel-track");
const songCards = document.querySelectorAll(".song-card");
const nextBtn = document.querySelector(".carousel-btn.next");
const prevBtn = document.querySelector(".carousel-btn.prev");
const dots = document.querySelectorAll(".dot");

let currentSong = 0;

function updateCarousel() {
  if (!carouselTrack || songCards.length === 0) return;

  carouselTrack.style.transform = `translateX(-${currentSong * 100}%)`;

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSong);
  });
}

if (nextBtn && prevBtn && carouselTrack) {
  nextBtn.addEventListener("click", () => {
    currentSong = (currentSong + 1) % songCards.length;
    updateCarousel();
  });

  prevBtn.addEventListener("click", () => {
    currentSong = (currentSong - 1 + songCards.length) % songCards.length;
    updateCarousel();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentSong = index;
      updateCarousel();
    });
  });
}



const spotifySongs = [
  "https://open.spotify.com/embed/track/31u6rUeIEXGrYVoh10U7eu?utm_source=generator&si=f4afb08b9b7f4574",
  "https://open.spotify.com/embed/track/4p62GFa1YeZYghMQokKnuh?utm_source=generator&si=2ad212dd02f54c22",
  "https://open.spotify.com/embed/track/4huVPggyslqTQBHwa33ooI?utm_source=generator&si=3c9ec29cd1e44cf5",
  "https://open.spotify.com/embed/track/7bfocP7GYoLOutUYpTI8tx?utm_source=generator&si=d2697d800d4b4147",
  "https://open.spotify.com/embed/track/1kEoU9Dmivr2JoOf7ramyT?utm_source=generator&si=ecb6494849d24400",
  "https://open.spotify.com/embed/track/4cgjA7B4fJBHyB9Ya2bu0t?utm_source=generator&si=9784642257e24ec4",
  "https://open.spotify.com/embed/track/3k9dGCm2R2Y70e87aMHYC3?utm_source=generator&si=e61437fb4b4d4368",
  "https://open.spotify.com/embed/track/46eu3SBuFCXWsPT39Yg3tJ?utm_source=generator&si=c2f1181d803a4615",
  "https://open.spotify.com/embed/track/5eSllZgRWCIJsDTAqFRwQw?utm_source=generator&si=157209e8a5da43b3",
  "https://open.spotify.com/embed/track/0CSy1IzmiaucuuqI6hH6DO?utm_source=generator&si=8b426528a8d94518",
  "https://open.spotify.com/embed/track/05neYxc9nmlxJ7uTOZPlnq?utm_source=generator&si=16e0181a53704e56",
  "https://open.spotify.com/embed/track/4UKPN3a2DsNomDTEQBuHOE?utm_source=generator&si=c97a5cdd40ab441c",
  "https://open.spotify.com/embed/track/3s7KWMB5RXOBM3PRcmdHh2?utm_source=generator&si=2ee747163752420e"
];

const spotifyTrack = document.getElementById("spotifyTrack");
const spotifyDots = document.getElementById("spotifyDots");
const spotifyPrev = document.querySelector(".spotify-prev");
const spotifyNext = document.querySelector(".spotify-next");

let spotifyIndex = 0;

function createSpotifyCarousel() {
  if (!spotifyTrack || !spotifyDots) return;

  spotifySongs.forEach((songUrl, index) => {
    const slide = document.createElement("article");
    slide.className = "spotify-slide";

    slide.innerHTML = `
      <iframe
        data-testid="embed-iframe"
        src="${songUrl}"
        width="100%"
        height="352"
        frameborder="0"
        allowfullscreen
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy">
      </iframe>
    `;

    spotifyTrack.appendChild(slide);

    const dot = document.createElement("button");
    dot.className = "spotify-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Ver canción ${index + 1}`);

    dot.addEventListener("click", () => {
      spotifyIndex = index;
      updateSpotifyCarousel();
    });

    spotifyDots.appendChild(dot);
  });

  updateSpotifyCarousel();
}

function updateSpotifyCarousel() {
  if (!spotifyTrack) return;

  spotifyTrack.style.transform = `translateX(-${spotifyIndex * 100}%)`;

  document.querySelectorAll(".spotify-dot").forEach((dot, index) => {
    dot.classList.toggle("active", index === spotifyIndex);
  });
}

if (spotifyPrev && spotifyNext) {
  spotifyPrev.addEventListener("click", () => {
    spotifyIndex = (spotifyIndex - 1 + spotifySongs.length) % spotifySongs.length;
    updateSpotifyCarousel();
  });

  spotifyNext.addEventListener("click", () => {
    spotifyIndex = (spotifyIndex + 1) % spotifySongs.length;
    updateSpotifyCarousel();
  });
}

createSpotifyCarousel();

