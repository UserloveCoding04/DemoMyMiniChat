const toggleButton = document.querySelector("#theme-toggle");
const body = document.body;

toggleButton.addEventListener("click", () => {
    body.classList.toggle("light-mode");
    body.classList.toggle("dark-mode");
    //Thay đổi theo click
    if (document.body.classList.contains("dark-mode")){
    toggleButton.textContent = "☀️";
    } else {
    toggleButton.textContent = "🌙";
    }
});
//Đăng nhập, đăng ký
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const showLogin = document.getElementById("show-login");
const showRegister = document.getElementById("show-register");

//Hiển thị mặc định đang nhập
loginForm.style.display = "block";
registerForm.style.display = "none";

showLogin.addEventListener("click", () => {
    loginForm.style.display = "block";
    registerForm.style.display = "none";
});
showRegister.addEventListener("click", () => {
    loginForm.style.display = "none";
    registerForm.style.display = "block";
});

document.addEventListener("DOMContentLoaded", function () {
  //Xử lý đăng ký
  document.getElementById("register-form").addEventListener("submit", async function (e) {
    e.preventDefault(); // không reload trang

    const data = {
      username: document.getElementById("username").value,
      email: document.getElementById("email").value,
      pw: document.getElementById("password").value,
      r_pw: document.getElementById("rePassword").value
    };

    try {
      const res = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json(); 

      if (res.status === 201) {
        alert("Đăng ký thành công! Quay lại đăng nhập");
        // chuyển tới form đăng nhập
        loginForm.style.display = "block";
        registerForm.style.display = "none";
      } else {
        alert(result.message || "Thông tin không hợp lệ. Vui lòng thử lại.");
        document.getElementById("register-form").reset(); 
      }
    } catch (err) {
      alert("Lỗi server. Vui lòng thử lại sau!");
      document.getElementById("register-form").reset();
    }
  });

  //Xử lý đăng nhập
  document.getElementById("login-form").addEventListener("submit", async function(e) {
    e.preventDefault();

    const data = {
      usn_login: document.getElementById("username_email").value,
      pw_login: document.getElementById("password_login").value
    };

    try {
      const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      const result = await res.json();

      if (res.status === 200) {
        alert(result.message);
        localStorage.setItem("username", result.username)
        window.location.href = "/community.html"; // trang cộng đồng chat
      } else {
          alert(result.message || "Tên đăng nhập hoặc mật khẩu không hợp lệ. Vui lòng thử lại.");
          document.getElementById("login-form").reset();
      }
    } catch (error) {
        alert("Lỗi server! Không thể đăng nhập.");
    }
  });
});
