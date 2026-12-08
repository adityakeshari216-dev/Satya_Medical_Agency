// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Business hours: 9:00 AM to 9:00 PM, every day, India Standard Time.
function updateBusinessStatus() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(now);
  const hour = Number(parts.find(part => part.type === "hour").value);
  const minute = Number(parts.find(part => part.type === "minute").value);
  const minutesNow = hour * 60 + minute;
  const isOpen = minutesNow >= 9 * 60 && minutesNow < 21 * 60;

  const status = document.getElementById("openStatus");
  const dot = document.getElementById("statusDot");
  const hoursStatus = document.getElementById("hoursStatus");

  status.textContent = isOpen ? "Open now" : "Closed now";
  hoursStatus.textContent = isOpen ? "The pharmacy is currently open" : "Currently closed · Opens at 9:00 AM";
  dot.classList.toggle("closed", !isOpen);
}
updateBusinessStatus();
setInterval(updateBusinessStatus, 60000);

// Enquiry form opens WhatsApp with a pre-filled message.
// This static website does not store or transmit form data to a server.
document.getElementById("enquiryForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();
  const error = document.getElementById("formError");
  const phonePattern = /^[0-9]{10}$/;

  if (!name || !phone || !message) {
    error.textContent = "Please complete all fields before continuing.";
    return;
  }
  if (!phonePattern.test(phone)) {
    error.textContent = "Please enter a valid 10-digit mobile number.";
    return;
  }
  error.textContent = "";
  const text = `Hello Satya Medical Agency,%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AEnquiry: ${encodeURIComponent(message)}`;
  window.open(`https://wa.me/919424331450?text=${text}`, "_blank", "noopener,noreferrer");
});

document.getElementById("year").textContent = new Date().getFullYear();
