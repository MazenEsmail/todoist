// Select the header element where the navigation will be inserted
const pageName = window.location.pathname.split("/").pop();
const header = document.querySelector(".reusedHeader");
function createNav() {
  return `
    <nav>
        <a href="homePage.html"><h1 class="logo"><span>To</span>DoIST</h1></a>
        <div class="seachInput">
          <input
            type="text"
            id="search"
            name="search"
            placeholder="Search "
            required
          />
          <a href="#">
            <div class="iconDiv">
              <i class="fa-solid fa-magnifying-glass"></i>
            </div>
          </a>
        </div>
        <ul>
          <li>
            <a href="#"
              ><img src="../IMG/Notifications.svg" alt="notification icon"
            /></a>
          </li>
          <li>
            <a href="#"><img src="../IMG/Cal.svg" alt="calendar icon" /></a>
          </li>
        </ul>
        <div class="date">
          <p id="dayname"></p>
          <p id="date"></p>
        </div>
      </nav>
  `;
}
const section = document.querySelector(".reusedInSection");
if (pageName === "dashBoard.html") {
  header.innerHTML = createNav();
  section.insertAdjacentHTML(
    "afterbegin",
    `<div class="listItem">
                <div class="info">
                    <div class="image">
                      <img src="../IMG/profile.png" alt="profile image" />
                    </div>
                    <div class="name">
                      <h2>John Doe</h2>
                      <p>john.doe@example.com</p>
                    </div>
                </div>
                <ul class="tableContent">
                    <li><a href="#"><i class="fa-solid fa-house"></i>Dashboard</a></li>
                    <li><a href="#"><i class="fa-solid fa-shoe-prints"></i>Vital Task</a></li>
                    <li><a href="#"><i class="fa-solid fa-clipboard-check"></i> My Task</a></li>
                    <li><a href="#"><i class="fa-solid fa-list-check"></i>Task Categories</a></li>
                    <li><a href="#"><i class="fa-solid fa-gear"></i>Settings</a></li>
                </ul>
                <div class="logout">
                    <a href="homePage.html"><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
                </div>
            </div>`,
  );
}

// const mainContent = document.querySelector('.reusedMain');

// Get the current date and display it in the header
const date = new Date();
const day = date.getDate();
const month = date.getMonth() + 1;
const year = date.getFullYear();
const dayname = date.toLocaleString("default", { weekday: "long" });
const dayName = document.getElementById("dayname");
const d = document.getElementById("date");
dayName.textContent = dayname;
d.textContent = `${day}/${month}/${year}`;
