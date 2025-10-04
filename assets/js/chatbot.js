// Chatbot functionality
;(() => {
  // Chatbot responses database
  const chatbotResponses = {
    pricing: {
      answer:
        "Our massage services range from $80-$100 depending on the type:\n\n• Swedish Massage: $80\n• Aromatherapy: $85\n• Deep Tissue: $90\n• Hot Stone: $100\n\nAll sessions are 60 minutes with extensions available. Would you like to book a session?",
      followUp: ["booking", "services"],
    },
    booking: {
      answer:
        "Booking is easy! You can:\n\n1. Click the 'Book Now' button on our website\n2. Call us at (555) 123-4567\n3. Send us a message on WhatsApp\n\nWe recommend booking at least 24 hours in advance, but we often accommodate same-day requests!",
      followUp: ["hours", "payment"],
    },
    hours: {
      answer:
        "We're available 7 days a week!\n\n📅 Monday - Sunday\n🕐 8:00 AM - 10:00 PM\n\nOur therapists can come to your location at your preferred time within these hours.",
      followUp: ["booking", "area"],
    },
    payment: {
      answer:
        "We accept multiple convenient payment methods:\n\n💳 Apple Pay\n💰 Zelle\n🏦 Chime\n💵 Cash\n\nPayment is due at the time of service. Gratuity is not included but always appreciated!",
      followUp: ["booking", "pricing"],
    },
    cancellation: {
      answer:
        "Our cancellation policy is flexible:\n\n✅ Free cancellation up to 4 hours before your appointment\n⚠️ Cancellations within 4 hours may incur a fee\n🔄 Rescheduling is always free!\n\nWe understand life happens and try to be as accommodating as possible.",
      followUp: ["booking"],
    },
    area: {
      answer:
        "We serve the Greater Metropolitan Area and surrounding communities.\n\n🚗 We come directly to your location!\n🏠 Home, office, or hotel\n📍 Travel fee may apply for locations outside our standard service area\n\nNot sure if we serve your area? Just ask!",
      followUp: ["booking", "hours"],
    },
    services: {
      answer:
        "We offer a variety of professional massage services:\n\n💆 Swedish Massage - Relaxation & stress relief\n💪 Deep Tissue - Chronic pain & tension\n🌸 Aromatherapy - Essential oils & mood enhancement\n🔥 Hot Stone - Deep relaxation & muscle pain\n\nEach service is customized to your needs!",
      followUp: ["pricing", "booking"],
    },
    therapists: {
      answer:
        "All our therapists are:\n\n✓ Licensed Massage Therapists (LMT)\n✓ Background checked\n✓ Insured and certified\n✓ Experienced professionals\n✓ Trained in multiple techniques\n\nYour safety and comfort are our top priorities!",
      followUp: ["booking", "services"],
    },
    preparation: {
      answer:
        "Preparing for your massage is simple:\n\n1. Ensure you have a quiet, comfortable space\n2. We bring all equipment (table, linens, oils)\n3. Just need room for our portable table\n4. Wear comfortable clothing\n\nThat's it! We handle everything else.",
      followUp: ["booking", "services"],
    },
    default: {
      answer:
        "I'm here to help! I can answer questions about:\n\n• Pricing & Services\n• Booking process\n• Operating hours\n• Payment methods\n• Cancellation policy\n• Service area\n\nWhat would you like to know?",
      followUp: ["pricing", "booking", "hours"],
    },
  }

  // DOM elements
  const chatbotButton = document.getElementById("chatbot-button")
  const chatbotWindow = document.getElementById("chatbot-window")
  const chatbotClose = document.getElementById("chatbot-close")
  const chatbotMessages = document.getElementById("chatbot-messages")
  const chatbotInput = document.getElementById("chatbot-input")
  const chatbotSend = document.getElementById("chatbot-send")
  const chatWithSupport = document.getElementById("chat-with-support")
  const chatbotBadge = document.querySelector(".chatbot-badge")

  // State
  let isOpen = false
  let messageCount = 0

  // Initialize chatbot
  function init() {
    // Event listeners
    chatbotButton.addEventListener("click", toggleChatbot)
    chatbotClose.addEventListener("click", toggleChatbot)
    chatbotSend.addEventListener("click", sendMessage)
    chatbotInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        sendMessage()
      }
    })

    // Quick reply buttons
    document.addEventListener("click", (e) => {
      if (e.target.classList.contains("quick-reply-btn")) {
        const question = e.target.getAttribute("data-question")
        handleQuickReply(question)
      }
    })

    // Chat with support button
    chatWithSupport.addEventListener("click", () => {
      const message = "Hello! I'd like to speak with a support team member."
      const messengerUrl = "https://m.me/davis.tyson.77?ref=" + encodeURIComponent(message)
      window.open(messengerUrl, "_blank")
    })
  }

  // Toggle chatbot window
  function toggleChatbot() {
    isOpen = !isOpen
    chatbotWindow.classList.toggle("active")

    if (isOpen) {
      chatbotButton.style.display = "none"
      chatbotInput.focus()
      // Hide badge when opened
      if (chatbotBadge) {
        chatbotBadge.style.display = "none"
      }
    } else {
      chatbotButton.style.display = "flex"
    }
  }

  // Send message
  function sendMessage() {
    const message = chatbotInput.value.trim()
    if (!message) return

    // Add user message
    addMessage(message, "user")
    chatbotInput.value = ""

    // Show typing indicator
    showTypingIndicator()

    // Process message and respond
    setTimeout(
      () => {
        hideTypingIndicator()
        const response = processMessage(message)
        addMessage(response.answer, "bot")

        // Add follow-up quick replies if available
        if (response.followUp && response.followUp.length > 0) {
          addFollowUpButtons(response.followUp)
        }
      },
      1000 + Math.random() * 1000,
    ) // Random delay for natural feel
  }

  // Process user message
  function processMessage(message) {
    const lowerMessage = message.toLowerCase()

    // Check for keywords
    if (lowerMessage.includes("price") || lowerMessage.includes("cost") || lowerMessage.includes("how much")) {
      return chatbotResponses.pricing
    } else if (
      lowerMessage.includes("book") ||
      lowerMessage.includes("appointment") ||
      lowerMessage.includes("schedule")
    ) {
      return chatbotResponses.booking
    } else if (lowerMessage.includes("hour") || lowerMessage.includes("time") || lowerMessage.includes("when")) {
      return chatbotResponses.hours
    } else if (lowerMessage.includes("pay") || lowerMessage.includes("payment") || lowerMessage.includes("accept")) {
      return chatbotResponses.payment
    } else if (lowerMessage.includes("cancel") || lowerMessage.includes("refund") || lowerMessage.includes("policy")) {
      return chatbotResponses.cancellation
    } else if (lowerMessage.includes("area") || lowerMessage.includes("location") || lowerMessage.includes("where")) {
      return chatbotResponses.area
    } else if (lowerMessage.includes("service") || lowerMessage.includes("massage") || lowerMessage.includes("type")) {
      return chatbotResponses.services
    } else if (
      lowerMessage.includes("therapist") ||
      lowerMessage.includes("certified") ||
      lowerMessage.includes("licensed")
    ) {
      return chatbotResponses.therapists
    } else if (lowerMessage.includes("prepare") || lowerMessage.includes("need") || lowerMessage.includes("bring")) {
      return chatbotResponses.preparation
    } else {
      return chatbotResponses.default
    }
  }

  // Handle quick reply
  function handleQuickReply(question) {
    const response = chatbotResponses[question] || chatbotResponses.default

    // Remove quick reply buttons
    const quickReplies = document.querySelector(".quick-replies")
    if (quickReplies) {
      quickReplies.remove()
    }

    // Add user message
    const questionText = getQuestionText(question)
    addMessage(questionText, "user")

    // Show typing indicator
    showTypingIndicator()

    // Add bot response
    setTimeout(
      () => {
        hideTypingIndicator()
        addMessage(response.answer, "bot")

        // Add follow-up quick replies if available
        if (response.followUp && response.followUp.length > 0) {
          addFollowUpButtons(response.followUp)
        }
      },
      1000 + Math.random() * 1000,
    )
  }

  // Get question text from key
  function getQuestionText(key) {
    const questions = {
      pricing: "What are your prices?",
      booking: "How do I book an appointment?",
      hours: "What are your operating hours?",
      payment: "What payment methods do you accept?",
      cancellation: "What's your cancellation policy?",
      area: "What areas do you serve?",
      services: "What services do you offer?",
      therapists: "Tell me about your therapists",
    }
    return questions[key] || "Tell me more"
  }

  // Add message to chat
  function addMessage(text, sender) {
    const messageDiv = document.createElement("div")
    messageDiv.className = `chatbot-message ${sender}-message`

    const avatar = document.createElement("div")
    avatar.className = "message-avatar"
    avatar.innerHTML = sender === "bot" ? '<i class="fas fa-spa"></i>' : '<i class="fas fa-user"></i>'

    const content = document.createElement("div")
    content.className = "message-content"

    const textP = document.createElement("p")
    textP.textContent = text
    textP.style.whiteSpace = "pre-line" // Preserve line breaks

    const time = document.createElement("span")
    time.className = "message-time"
    time.textContent = getCurrentTime()

    content.appendChild(textP)
    content.appendChild(time)

    messageDiv.appendChild(avatar)
    messageDiv.appendChild(content)

    chatbotMessages.appendChild(messageDiv)
    scrollToBottom()

    messageCount++
  }

  // Add follow-up buttons
  function addFollowUpButtons(followUpKeys) {
    // Remove existing quick replies
    const existingReplies = document.querySelector(".quick-replies")
    if (existingReplies) {
      existingReplies.remove()
    }

    const quickReplies = document.createElement("div")
    quickReplies.className = "quick-replies"

    followUpKeys.forEach((key) => {
      const button = document.createElement("button")
      button.className = "quick-reply-btn"
      button.setAttribute("data-question", key)
      button.textContent = getButtonText(key)
      quickReplies.appendChild(button)
    })

    chatbotMessages.appendChild(quickReplies)
    scrollToBottom()
  }

  // Get button text from key
  function getButtonText(key) {
    const buttons = {
      pricing: "Pricing & Services",
      booking: "How to Book",
      hours: "Operating Hours",
      payment: "Payment Methods",
      cancellation: "Cancellation Policy",
      area: "Service Area",
      services: "Our Services",
    }
    return buttons[key] || key
  }

  // Show typing indicator
  function showTypingIndicator() {
    const typingDiv = document.createElement("div")
    typingDiv.className = "typing-indicator"
    typingDiv.id = "typing-indicator"

    const avatar = document.createElement("div")
    avatar.className = "message-avatar"
    avatar.innerHTML = '<i class="fas fa-spa"></i>'

    const dots = document.createElement("div")
    dots.className = "typing-dots"
    dots.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>'

    typingDiv.appendChild(avatar)
    typingDiv.appendChild(dots)

    chatbotMessages.appendChild(typingDiv)
    scrollToBottom()
  }

  // Hide typing indicator
  function hideTypingIndicator() {
    const typingIndicator = document.getElementById("typing-indicator")
    if (typingIndicator) {
      typingIndicator.remove()
    }
  }

  // Scroll to bottom of messages
  function scrollToBottom() {
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight
  }

  // Get current time
  function getCurrentTime() {
    const now = new Date()
    let hours = now.getHours()
    const minutes = now.getMinutes()
    const ampm = hours >= 12 ? "PM" : "AM"
    hours = hours % 12
    hours = hours ? hours : 12
    const minutesStr = minutes < 10 ? "0" + minutes : minutes
    return hours + ":" + minutesStr + " " + ampm
  }

  // Initialize when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init)
  } else {
    init()
  }
})()
