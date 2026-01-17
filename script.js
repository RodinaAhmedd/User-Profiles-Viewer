const loader = document.getElementById("loader");
const singleUserDiv = document.getElementById("singleUser");
const usersSelect = document.getElementById("usersSelect");
const selectedUserDiv = document.getElementById("selectedUser");


// Get Single User
function getUser() {
  const id = document.getElementById("userId").value;

  if (!id || id < 1) {
    showErrorAlert("Please enter a valid user ID");
    return;
  }

  loader.style.display = "block";
  singleUserDiv.innerHTML = "";

  const xhr = new XMLHttpRequest();
  xhr.open("GET", `https://api.github.com/users?since=${id}&per_page=1`);

  xhr.onload = function () {
    loader.style.display = "none";

    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      if (data.length === 0) {
        شlert("User not found");
        return;
      }
      singleUserDiv.innerHTML = createCard(data[0]);
    } else {
    alert("User not found");
    }
  };

  xhr.onerror = function () {
    loader.style.display = "none";
    showErrorAlert("Network error while fetching user data.");
  };

  xhr.send();
}

// Load All Users on page load
window.onload = function () {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "https://api.github.com/users?per_page=12");

  xhr.onload = function () {
    if (xhr.status === 200) {
      const users = JSON.parse(xhr.responseText);

      if (!Array.isArray(users)) {
        showErrorAlert("Unexpected API response");
        return;
      }

      users.forEach(user => {
        const option = document.createElement("option");
        option.value = user.login;
        option.textContent = user.login;
        usersSelect.appendChild(option);
      });
    }
  };

  xhr.onerror = function () {
    showErrorAlert("Failed to load users. Check your internet connection.");
  };

  xhr.send();
};

// Show Selected User from dropdown
function showSelectedUser() {
  const login = usersSelect.value;
  if (!login) return;

  selectedUserDiv.innerHTML = "";
  loader.style.display = "block";

  const xhr = new XMLHttpRequest();
  xhr.open("GET", `https://api.github.com/users/${login}`);

  xhr.onload = function () {
    loader.style.display = "none";

    if (xhr.status === 200) {
      const user = JSON.parse(xhr.responseText);
      selectedUserDiv.innerHTML = createCard(user);
    } else {
      showErrorAlert("Failed to load user data");
    }
  };

  xhr.onerror = function () {
    loader.style.display = "none";
    showErrorAlert("Network error while fetching selected user.");
  };

  xhr.send();
}

// Create User Card
function createCard(user) {
  return `
    <div class="card">
      <img src="${user.avatar_url}" alt="${user.login}">
      <h3>${user.login}</h3>
      <p><a href="${user.html_url}" target="_blank">${user.html_url}</a></p>
    </div>
  `;
}
