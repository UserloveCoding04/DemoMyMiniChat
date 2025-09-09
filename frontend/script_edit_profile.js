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

document.addEventListener("DOMContentLoaded", async function () {
    const username = localStorage.getItem("username");
    if (!username) {
        alert("Bạn chưa đăng nhập!");
        window.location.href = "/login.html";
        return;
    }

    try {
        const res = await fetch(`http://localhost:3000/user/${username}`);
        const data = await res.json();
        if (res.status == 200) {
            document.getElementById("username").value = data.username || "";
            document.getElementById("email").value = data.email || "";
            document.getElementById("password").value = data.pw || "";
        } else {
            alert("Không lấy được thông tin người dùng");
        }
    } catch (err) {
        console.error(err);
        alert("Lỗi khi tải thông tin người dùng");
    }

    document.getElementById("save").addEventListener("click", async function(e) {
        const newPw = document.getElementById('new_password').value;
        const confirmPw = document.getElementById('confirm_password').value;
        const msg = document.getElementById('message');

        if (!newPw || !confirmPw) {
            msg.textContent = "Vui lòng nhập đầy đủ mật khẩu mới.";
            msg.style.color = "red";
            return;
        }

        if (newPw !== confirmPw) {
            msg.textContent = "Mật khẩu nhập lại không khớp!";
            msg.style.color = "red";
            return;
        }

        try {
            // Gửi mật khẩu mới lên server để update
            const response = await fetch('/update-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: username,  // Hoặc lấy từ session / localStorage
                    newPassword: newPw
                })
            });

            const result = await response.json();
            if (result.success) {
                document.getElementById('password').value = newPw;
                msg.textContent = "Đổi mật khẩu thành công!";
                msg.style.color = "green";

                // Xoá ô nhập mới và nhập lại
                document.getElementById('new_password').value = '';
                document.getElementById('confirm_password').value = '';
            } else {
                msg.textContent = "Lỗi: " + result.message;
                msg.style.color = "red";
            }
        } catch (error) {
            console.error(error);
            msg.textContent = "Có lỗi xảy ra khi kết nối server.";
            msg.style.color = "red";
        }
    });
});
