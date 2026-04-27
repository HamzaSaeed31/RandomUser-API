document.getElementById("fetchUser").addEventListener("click", () => {
  const count = document.getElementById("userCount").value;

  fetch(`https://randomuser.me/api/?results=${count}`)
    .then((response) => response.json())
    .then((data) => {
      const tbody = document.querySelector("#userTable tbody");
      tbody.innerHTML = "";

      data.results.forEach((user) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${user.name.title} ${user.name.first} ${user.name.last}</td>
          <td>${user.gender}</td>
          <td>${user.email}</td>
          <td>${user.phone}</td>
          <td>${user.login.username}</td>
          <td>${user.login.password}</td>
          <td>${user.location.country}</td>
        `;
        tbody.appendChild(row);
      });
    })
    .catch((error) => {
      console.error("Error fetching data:", error);
    });
});

// const request = fetch("https://randomuser.me/api/")
//   .then((response) => response.json())
//   .then((data) => {
//     console.log("Fetched data:", data);
//     console.log(
//       "name:",
//       data.results[0].name.title,
//       data.results[0].name.first,
//       data.results[0].name.last,
//     );
//     console.log("email:", data.results[0].email);
//     console.log("cell:", data.results[0].cell);
//     console.log("username:", data.results[0].login.username);
//     console.log("password:", data.results[0].login.password);
//   })
//   .catch((error) => {
//     console.error("Error fetching data:", error);
//   });
