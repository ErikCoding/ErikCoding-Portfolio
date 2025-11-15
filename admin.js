// Admin credentials (ZMIEŃ TO NA BEZPIECZNIEJSZE ROZWIĄZANIE W PRODUKCJI!)
const ADMIN_USERNAME = "admin"
const ADMIN_PASSWORD = "erikcoding2025"

// Check if user is logged in
let isLoggedIn = sessionStorage.getItem("adminLoggedIn") === "true"

const loginContainer = document.getElementById("loginContainer")
const adminDashboard = document.getElementById("adminDashboard")
const loginForm = document.getElementById("loginForm")
const errorMessage = document.getElementById("errorMessage")
const logoutBtn = document.getElementById("logoutBtn")

// Show appropriate screen
if (isLoggedIn) {
  showDashboard()
} else {
  showLogin()
}

// Login form handler
loginForm.addEventListener("submit", (e) => {
  e.preventDefault()

  const username = document.getElementById("username").value
  const password = document.getElementById("password").value

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    sessionStorage.setItem("adminLoggedIn", "true")
    isLoggedIn = true
    showDashboard()
  } else {
    errorMessage.textContent = "Nieprawidłowa nazwa użytkownika lub hasło"
    errorMessage.classList.add("show")
    setTimeout(() => {
      errorMessage.classList.remove("show")
    }, 3000)
  }
})

// Logout handler
logoutBtn.addEventListener("click", () => {
  sessionStorage.removeItem("adminLoggedIn")
  isLoggedIn = false
  showLogin()
})

function showLogin() {
  loginContainer.style.display = "flex"
  adminDashboard.style.display = "none"
}

function showDashboard() {
  loginContainer.style.display = "none"
  adminDashboard.style.display = "block"
  loadMessages()
}

// Load messages from Firebase
function loadMessages() {
  const loading = document.getElementById("loading")
  const messagesList = document.getElementById("messagesList")
  const noMessages = document.getElementById("noMessages")
  const totalMessagesEl = document.getElementById("totalMessages")
  const todayMessagesEl = document.getElementById("todayMessages")

  if (!window.firebaseDB || !window.firebaseRef || !window.firebaseOnValue) {
    loading.innerHTML = `
            <div class="error-state">
                <div style="font-size: 3rem; margin-bottom: 1rem;">⚠️</div>
                <h3>Firebase nie jest skonfigurowany</h3>
                <p>Skonfiguruj Firebase w pliku index.html, aby zobaczyć wiadomości.</p>
            </div>
        `
    return
  }

  const messagesRef = window.firebaseRef(window.firebaseDB, "messages")

  window.firebaseOnValue(
    messagesRef,
    (snapshot) => {
      loading.style.display = "none"
      messagesList.innerHTML = ""

      const data = snapshot.val()

      if (!data) {
        noMessages.style.display = "block"
        totalMessagesEl.textContent = "0"
        todayMessagesEl.textContent = "0"
        return
      }

      noMessages.style.display = "none"

      // Convert to array and sort by timestamp (newest first)
      const messages = Object.entries(data)
        .map(([id, msg]) => ({ id, ...msg }))
        .sort((a, b) => b.timestamp - a.timestamp)

      // Calculate today's messages
      const today = new Date().setHours(0, 0, 0, 0)
      const todayCount = messages.filter((msg) => msg.timestamp >= today).length

      // Update stats
      totalMessagesEl.textContent = messages.length
      todayMessagesEl.textContent = todayCount

      // Display messages
      messages.forEach((message, index) => {
        const messageCard = document.createElement("div")
        messageCard.className = "message-card"
        messageCard.style.animationDelay = `${index * 0.1}s`

        messageCard.innerHTML = `
                <div class="message-header">
                    <div class="message-sender">
                        <div class="message-name">${escapeHtml(message.name)}</div>
                        <div class="message-email">${escapeHtml(message.email)}</div>
                    </div>
                    <div class="message-date">${escapeHtml(message.date)}</div>
                </div>
                <div class="message-subject">📋 ${escapeHtml(message.subject)}</div>
                <div class="message-body">${escapeHtml(message.message)}</div>
            `

        messagesList.appendChild(messageCard)
      })
    },
    (error) => {
      console.error("Error loading messages:", error)
      loading.innerHTML = `
            <div class="error-state">
                <div style="font-size: 3rem; margin-bottom: 1rem;">❌</div>
                <h3>Błąd ładowania wiadomości</h3>
                <p>Sprawdź konfigurację Firebase i spróbuj ponownie.</p>
            </div>
        `
    },
  )
}

// Helper function to escape HTML
function escapeHtml(text) {
  const div = document.createElement("div")
  div.textContent = text
  return div.innerHTML
}

console.log("Admin Panel - Loaded successfully! 🔐")
