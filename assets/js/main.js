// Main JavaScript file
;(() => {
  // Navbar scroll effect
  window.addEventListener("scroll", () => {
    const navbar = document.getElementById("mainNav")
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled")
    } else {
      navbar.classList.remove("scrolled")
    }
  })

  // Load services preview on homepage
  if (document.getElementById("servicesPreview")) {
    loadServicesPreview()
  }

  function loadServicesPreview() {
    const services = [
      {
        title: "Swedish Massage",
        description: "Relaxing massage using long strokes and kneading for stress relief and improved circulation.",
        price: "$80",
        duration: "60 min",
        image:
          "https://www.health.com/thmb/3x2SXCdrwYCun8rme7nUiG3PzMU=/5760x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-1175433234-034014dc5b9c45edaeaf04c7b80ceafc.jpg",
      },
      {
        title: "Deep Tissue Massage",
        description: "Targets deeper muscle layers to release chronic tension and aid injury recovery.",
        price: "$90",
        duration: "60-90 min",
        image:
          "https://images.squarespace-cdn.com/content/v1/6447eeb38baf0c31deed937f/1722295849903-M9NOJ65FQ8FGGSP0Y8WL/Screenshot+2024-07-29+192752.png",
      },
      {
        title: "Aromatherapy Massage",
        description: "Combines massage with essential oils for enhanced relaxation and therapeutic benefits.",
        price: "$85",
        duration: "60-75 min",
        image: "https://www.comforthealth.co.uk/wp-content/uploads/2021/11/Aromatherapy-massage-bristol.jpg",
      },
    ]

    const container = document.getElementById("servicesPreview")
    if (!container) return

    services.forEach((service) => {
      const col = document.createElement("div")
      col.className = "col-md-4"

      const card = document.createElement("div")
      card.className = "service-card"

      card.innerHTML = `
                <div class="service-image">
                    <img src="${service.image}" alt="${service.title}">
                    <div class="service-price">${service.price}</div>
                </div>
                <div class="service-content">
                    <h5>${service.title}</h5>
                    <div class="service-duration">
                        <i class="fas fa-clock me-2"></i>${service.duration}
                    </div>
                    <p>${service.description}</p>
                    <a href="booking.html" class="btn btn-primary w-100">Book Now</a>
                </div>
            `

      col.appendChild(card)
      container.appendChild(col)
    })
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href")
      if (href !== "#" && href !== "") {
        e.preventDefault()
        const target = document.querySelector(href)
        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          })
        }
      }
    })
  })

  // Form validation helper
  window.validateForm = (formId) => {
    const form = document.getElementById(formId)
    if (!form) return false

    const inputs = form.querySelectorAll("input[required], textarea[required]")
    let isValid = true

    inputs.forEach((input) => {
      if (!input.value.trim()) {
        isValid = false
        input.classList.add("is-invalid")
      } else {
        input.classList.remove("is-invalid")
      }
    })

    return isValid
  }

  // Initialize tooltips if Bootstrap is loaded
  const bootstrap = window.bootstrap // Declare the bootstrap variable
  if (typeof bootstrap !== "undefined") {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    tooltipTriggerList.map((tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl))
  }
})()
