// Navbar scroll effect
const navbar = document.getElementById("navbar")
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }
})

// Mobile menu toggle
const hamburger = document.getElementById("hamburger")
const navMenu = document.getElementById("navMenu")

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active")
  navMenu.classList.toggle("active")
})

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active")
    navMenu.classList.remove("active")
  })
})

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      const offsetTop = target.offsetTop - 70
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  })
})

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("aos-animate")
    }
  })
}, observerOptions)

// Observe all elements with data-aos attribute
document.querySelectorAll("[data-aos]").forEach((el) => {
  observer.observe(el)
})

// Skill bars animation
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const progressBars = entry.target.querySelectorAll(".skill-progress")
        progressBars.forEach((bar) => {
          const width = bar.getAttribute("data-width")
          setTimeout(() => {
            bar.style.width = width + "%"
          }, 100)
        })
        skillObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.5 },
)

const skillsSection = document.querySelector(".skills")
if (skillsSection) {
  skillObserver.observe(skillsSection)
}

function showToast(title, message, type = "success") {
  const toastContainer = document.getElementById("toastContainer")

  const toast = document.createElement("div")
  toast.className = `toast ${type}`

  const icon = type === "success" ? "✓" : "✕"

  toast.innerHTML = `
    <div class="toast-icon">${icon}</div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
    <button class="toast-close">×</button>
  `

  toastContainer.appendChild(toast)

  // Close button functionality
  const closeBtn = toast.querySelector(".toast-close")
  closeBtn.addEventListener("click", () => {
    toast.classList.add("removing")
    setTimeout(() => toast.remove(), 300)
  })

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (toast.parentElement) {
      toast.classList.add("removing")
      setTimeout(() => toast.remove(), 300)
    }
  }, 5000)
}

const contactForm = document.getElementById("contactForm")
if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault()

    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const subject = document.getElementById("subject").value || "Brak tematu"
    const message = document.getElementById("message").value

    const submitButton = contactForm.querySelector('button[type="submit"]')
    const originalText = submitButton.textContent
    submitButton.textContent = "Wysyłanie..."
    submitButton.disabled = true

    try {
      // Save to Firebase
      if (window.firebaseDB && window.firebaseRef && window.firebasePush && window.firebaseSet) {
        const messagesRef = window.firebaseRef(window.firebaseDB, "messages")
        const newMessageRef = window.firebasePush(messagesRef)

        await window.firebaseSet(newMessageRef, {
          name: name,
          email: email,
          subject: subject,
          message: message,
          timestamp: Date.now(),
          date: new Date().toLocaleString("pl-PL"),
        })

        // Show modern success notification
        showToast("Wiadomość wysłana!", `Dziękuję ${name}! Odpowiem na adres ${email} wkrótce.`, "success")

        // Reset form
        contactForm.reset()
      } else {
        throw new Error("Firebase not initialized")
      }
    } catch (error) {
      console.error("Error saving message:", error)
      showToast("Błąd wysyłania", "Wystąpił problem. Spróbuj ponownie lub skontaktuj się bezpośrednio.", "error")
    } finally {
      submitButton.textContent = originalText
      submitButton.disabled = false
    }
  })
}

const adminSecretBtn = document.getElementById("adminSecretBtn")
if (adminSecretBtn) {
  adminSecretBtn.addEventListener("click", () => {
    window.location.href = "admin.html"
  })
}

// Parallax effect for floating shapes
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const shapes = document.querySelectorAll(".floating-shape")

  shapes.forEach((shape, index) => {
    const speed = 0.5 + index * 0.1
    shape.style.transform = `translateY(${scrolled * speed}px)`
  })
})

// Add loading animation
window.addEventListener("load", () => {
  document.body.style.opacity = "0"
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease"
    document.body.style.opacity = "1"
  }, 100)
})

// Typing Effect
const typingText = document.querySelector(".typing-text")
const phrases = [
  "Tworzę nowoczesne strony internetowe",
  "Szybki czas realizacji twojej strony",
  "Optymalizacja pod SEO",
  "Gwarancja wysokiej jakości",
]
let phraseIndex = 0
let charIndex = 0
let isDeleting = false

function typeEffect() {
  const currentPhrase = phrases[phraseIndex]

  if (isDeleting) {
    typingText.textContent = currentPhrase.substring(0, charIndex - 1)
    charIndex--
  } else {
    typingText.textContent = currentPhrase.substring(0, charIndex + 1)
    charIndex++
  }

  if (!isDeleting && charIndex === currentPhrase.length) {
    setTimeout(() => (isDeleting = true), 2000)
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false
    phraseIndex = (phraseIndex + 1) % phrases.length
  }

  const typingSpeed = isDeleting ? 50 : 100
  setTimeout(typeEffect, typingSpeed)
}

// Start typing effect when page loads
window.addEventListener("load", () => {
  setTimeout(typeEffect, 500)
})

// Custom Cursor
const cursor = document.getElementById("cursor")
const cursorFollower = document.getElementById("cursorFollower")

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px"
  cursor.style.top = e.clientY + "px"

  setTimeout(() => {
    cursorFollower.style.left = e.clientX + "px"
    cursorFollower.style.top = e.clientY + "px"
  }, 100)
})

// Cursor hover effect on links and buttons
const interactiveElements = document.querySelectorAll("a, button, .service-card, .portfolio-item")
interactiveElements.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursor.style.transform = "translate(-50%, -50%) scale(1.5)"
    cursorFollower.style.transform = "translate(-50%, -50%) scale(2)"
  })

  el.addEventListener("mouseleave", () => {
    cursor.style.transform = "translate(-50%, -50%) scale(1)"
    cursorFollower.style.transform = "translate(-50%, -50%) scale(1.5)"
  })
})

// Progress Bar
window.addEventListener("scroll", () => {
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
  const scrolled = (winScroll / height) * 100
  document.getElementById("progressBar").style.width = scrolled + "%"
})

console.log("ErikCoding Portfolio - Loaded successfully! 🚀")
