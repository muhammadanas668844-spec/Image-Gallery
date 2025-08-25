// Image data with Unsplash photos
const images = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop&crop=center",
    title: "Mountain Landscape",
    description: "Breathtaking mountain vista at golden hour",
  },
  {
    id: 2,
    src: "https://plus.unsplash.com/premium_photo-1664300792059-863ccfe55932?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Forest Path",
    description: "Serene forest trail leading into the distance",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&h=800&fit=crop&crop=center",
    title: "Ocean Waves",
    description: "Powerful waves crashing against rocky shores",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1200&h=800&fit=crop&crop=center",
    title: "Desert Dunes",
    description: "Golden sand dunes under starlit sky",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop&crop=center",
    title: "City Lights",
    description: "Urban skyline illuminated at night",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200&h=800&fit=crop&crop=center",
    title: "Tropical Paradise",
    description: "Crystal clear waters and pristine beaches",
  },
]

// Gallery state
let currentIndex = 0
let isAutoPlay = true
let autoPlayInterval

// DOM elements
const imageSlider = document.getElementById("imageSlider")
const dotIndicators = document.getElementById("dotIndicators")
const thumbnailStrip = document.getElementById("thumbnailStrip")
const prevBtn = document.getElementById("prevBtn")
const nextBtn = document.getElementById("nextBtn")
const playPauseBtn = document.getElementById("playPauseBtn")
const lightbox = document.getElementById("lightbox")
const lightboxImage = document.getElementById("lightboxImage")
const lightboxTitle = document.getElementById("lightboxTitle")
const lightboxDescription = document.getElementById("lightboxDescription")
const closeLightbox = document.getElementById("closeLightbox")
const loading = document.getElementById("loading")

// Initialize gallery
function initGallery() {
  console.log("[v0] Initializing gallery...")
  console.log("[v0] DOM elements found:", {
    imageSlider: !!imageSlider,
    dotIndicators: !!dotIndicators,
    thumbnailStrip: !!thumbnailStrip,
    loading: !!loading,
  })

  createSlides()
  createDots()
  createThumbnails()
  updateGallery()
  startAutoPlay()

  console.log("[v0] Gallery initialized, hiding loading screen...")
  // Hide loading screen
  setTimeout(() => {
    loading.classList.add("hidden")
    console.log("[v0] Loading screen hidden")
  }, 1000)
}

// Create slide elements
function createSlides() {
  imageSlider.innerHTML = ""
  images.forEach((image, index) => {
    const slide = document.createElement("div")
    slide.className = "slide"
    slide.innerHTML = `
            <img src="${image.src}" alt="${image.title}" onclick="openLightbox(${index})">
            <div class="slide-overlay">
                <h2 class="slide-title">${image.title}</h2>
                <p class="slide-description">${image.description}</p>
            </div>
        `
    imageSlider.appendChild(slide)
  })
}

// Create dot indicators
function createDots() {
  dotIndicators.innerHTML = ""
  images.forEach((_, index) => {
    const dot = document.createElement("div")
    dot.className = "dot"
    dot.onclick = () => goToSlide(index)
    dotIndicators.appendChild(dot)
  })
}

// Create thumbnails
function createThumbnails() {
  thumbnailStrip.innerHTML = ""
  images.forEach((image, index) => {
    const thumbnail = document.createElement("div")
    thumbnail.className = "thumbnail"
    thumbnail.onclick = () => goToSlide(index)
    thumbnail.innerHTML = `<img src="${image.src}" alt="${image.title}">`
    thumbnailStrip.appendChild(thumbnail)
  })
}

// Update gallery display
function updateGallery() {
  // Update slider position
  imageSlider.style.transform = `translateX(-${currentIndex * 100}%)`

  // Update dots
  document.querySelectorAll(".dot").forEach((dot, index) => {
    dot.classList.toggle("active", index === currentIndex)
  })

  // Update thumbnails
  document.querySelectorAll(".thumbnail").forEach((thumb, index) => {
    thumb.classList.toggle("active", index === currentIndex)
  })
}

// Navigation functions
function nextSlide() {
  currentIndex = (currentIndex + 1) % images.length
  updateGallery()
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + images.length) % images.length
  updateGallery()
}

function goToSlide(index) {
  currentIndex = index
  updateGallery()
}

// Auto-play functionality
function startAutoPlay() {
  if (autoPlayInterval) clearInterval(autoPlayInterval)
  if (isAutoPlay) {
    autoPlayInterval = setInterval(nextSlide, 4000)
  }
}

function toggleAutoPlay() {
  isAutoPlay = !isAutoPlay
  const icon = playPauseBtn.querySelector(".icon")
  const text = playPauseBtn.querySelector(".text")

  if (isAutoPlay) {
    icon.textContent = "⏸️"
    text.textContent = "Pause"
    startAutoPlay()
  } else {
    icon.textContent = "▶️"
    text.textContent = "Play"
    clearInterval(autoPlayInterval)
  }
}

// Lightbox functions
function openLightbox(index) {
  const image = images[index]
  lightboxImage.src = image.src
  lightboxImage.alt = image.title
  lightboxTitle.textContent = image.title
  lightboxDescription.textContent = image.description
  lightbox.classList.add("active")
  document.body.style.overflow = "hidden"
}

function closeLightboxModal() {
  lightbox.classList.remove("active")
  document.body.style.overflow = "auto"
}

// Event listeners
prevBtn.addEventListener("click", prevSlide)
nextBtn.addEventListener("click", nextSlide)
playPauseBtn.addEventListener("click", toggleAutoPlay)
closeLightbox.addEventListener("click", closeLightboxModal)

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "ArrowLeft":
      prevSlide()
      break
    case "ArrowRight":
      nextSlide()
      break
    case " ":
      e.preventDefault()
      toggleAutoPlay()
      break
    case "Escape":
      closeLightboxModal()
      break
  }
})

// Close lightbox when clicking outside
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightboxModal()
  }
})

// Touch/swipe support for mobile
let touchStartX = 0
let touchEndX = 0

imageSlider.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX
})

imageSlider.addEventListener("touchend", (e) => {
  touchEndX = e.changedTouches[0].screenX
  handleSwipe()
})

function handleSwipe() {
  const swipeThreshold = 50
  const diff = touchStartX - touchEndX

  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) {
      nextSlide()
    } else {
      prevSlide()
    }
  }
}

// Initialize gallery when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  console.log("[v0] DOM Content Loaded, starting initialization...")
  initGallery()
})
