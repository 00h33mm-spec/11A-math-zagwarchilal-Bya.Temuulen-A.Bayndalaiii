function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user === "admin" && pass === "1234") {
    document.getElementById("msg").style.color = "green";
    document.getElementById("msg").innerText = "Login successful!";
    alert("Welcome, " + user + "!");
  } else {
    document.getElementById("msg").style.color = "red";
    document.getElementById("msg").innerText = "Wrong username or password!";
  }
}
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let msg = document.getElementById("msg");

    if (user === "admin" && pass === "1234") {
        msg.style.color = "green";
        msg.innerText = "Амжилттай нэвтэрлээ ✅";
    } else {
        msg.style.color = "red";
        msg.innerText = "Нэр эсвэл нууц үг буруу ❌";
    }
}
