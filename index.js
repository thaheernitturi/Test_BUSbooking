const BASE_URL = "https://crudcrud.com/api/e6808bcf198244a7a3f97976ef8917e3/busBooking";

const form = document.getElementById("bookingForm");
const bookingList = document.getElementById("bookingList");
const filterSelect = document.getElementById("filter");

form.addEventListener("submit", handleFormSubmit);
filterSelect.addEventListener("change", applyFilter);

// CREATE BOOKING
function handleFormSubmit(e) {
  e.preventDefault();

  const booking = {
    username: document.getElementById("username").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    bus: document.getElementById("bus").value,
  };

  axios.post(BASE_URL, booking)
    .then(res => {
      displayBooking(res.data, true);
      form.reset();
    })
    .catch(err => console.log(err));
}

// DISPLAY BOOKING
function displayBooking(data, prepend = false) {
  const li = document.createElement("li");
  li.innerHTML = `
    ${data.username} - ${data.email} - ${data.phone} - <strong>${data.bus}</strong>
    <button onclick="editBooking('${data._id}', '${data.username}', '${data.email}', '${data.phone}', '${data.bus}')">Edit</button>
    <button onclick="deleteBooking('${data._id}')">Delete</button>
  `;

  if (prepend) {
    bookingList.prepend(li);
  } else {
    bookingList.appendChild(li);
  }
}

// LOAD BOOKINGS ON PAGE LOAD
window.addEventListener("DOMContentLoaded", () => {
  axios.get(BASE_URL)
    .then(res => {
      res.data.forEach(booking => displayBooking(booking));
    })
    .catch(err => console.log(err));
});

// DELETE BOOKING
function deleteBooking(id) {
  axios.delete(`${BASE_URL}/${id}`)
    .then(() => {
      location.reload();
    })
    .catch(err => console.log(err));
}

// EDIT BOOKING
function editBooking(id, name, email, phone, bus) {
  document.getElementById("username").value = name;
  document.getElementById("email").value = email;
  document.getElementById("phone").value = phone;
  document.getElementById("bus").value = bus;

  deleteBooking(id);
}

// FILTER FUNCTION
function applyFilter() {
  const selected = filterSelect.value;

  axios.get(BASE_URL)
    .then(res => {
      bookingList.innerHTML = "";

      const filtered = selected === "All"
        ? res.data
        : res.data.filter(item => item.bus === selected);

      filtered.forEach(item => displayBooking(item));
    })
    .catch(err => console.log(err));
}