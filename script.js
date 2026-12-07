const form = document.getElementById("bookingForm");
const confirmation = document.getElementById("confirmation");
const receiptDetails = document.getElementById("receiptDetails");
const bookingIdText = document.getElementById("bookingId");
const dateInput = document.getElementById("bookingDate");

// Prevent selecting a date in the past.
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split("T")[0];
dateInput.min = localToday;

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const bookingId = "ROYAL" + Date.now().toString().slice(-6);
  const details = [
    ["Name", data.get("name")],
    ["Email", data.get("email")],
    ["Phone", data.get("phone")],
    ["Date", data.get("date")],
    ["Time", data.get("time")],
    ["Guests", data.get("guests")],
    ["Food preference", data.get("food")],
    ["Special requests", data.get("requests") || "None"]
  ];

  bookingIdText.textContent = "Booking ID: " + bookingId;
  receiptDetails.replaceChildren();

  details.forEach(function ([label, value]) {
    const line = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = label + ": ";
    line.append(strong, document.createTextNode(value));
    receiptDetails.appendChild(line);
  });

  confirmation.hidden = false;
  confirmation.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("printReceipt").addEventListener("click", function () {
  window.print();
});

document.getElementById("newBooking").addEventListener("click", function () {
  form.reset();
  confirmation.hidden = true;
  form.scrollIntoView({ behavior: "smooth", block: "start" });
});
