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

document.addEventListener("DOMContentLoaded", function () {
  const chatBox = document.getElementById('chat-box');
  const chatInput = document.getElementById('share-input');
  const sendBtn = document.getElementById('send-btn');
  const attachBtn = document.getElementById('attach-btn');
  const imageInput = document.getElementById('image-input');
  const imagePreview = document.getElementById('image-preview');
  const previewImg = document.getElementById('preview-img');
  const removeImageBtn = document.getElementById('remove-image');

  let imageDataURL = ''; // dữ liệu ảnh tạm

  // Giả lập username từ localStorage hoặc fallback
  const username = localStorage.getItem("username") || "guest";
  const usernameDisplay = document.getElementById("display-username");

  if (usernameDisplay) {
    usernameDisplay.textContent = `@${username}`;
  }

  // Sự kiện nhấn nút gửi
  sendBtn.addEventListener('click', () => {
    const messageText = chatInput.value.trim();

    if (!messageText && !imageDataURL) return; // không gửi nếu rỗng

    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');

    // Tên người dùng
    const userNode = document.createElement('strong');
    userNode.textContent = `@${username}`;
    messageDiv.appendChild(userNode);

    // Nội dung tin nhắn
    if (messageText) {
      const textNode = document.createElement('p');
      textNode.textContent = messageText;
      messageDiv.appendChild(textNode);
    }

    // Hình ảnh nếu có
    if (imageDataURL) {
      const imgNode = document.createElement('img');
      imgNode.src = imageDataURL;
      imgNode.style.maxWidth = "200px";
      imgNode.style.display = "block";
      imgNode.style.marginTop = "5px";
      messageDiv.appendChild(imgNode);

      // Reset preview sau gửi
      previewImg.src = '';
      imageInput.value = '';
      imagePreview.classList.add('hidden');
      imageDataURL = '';
    }

    // Các icon action
    const actionDiv = document.createElement('div');
    actionDiv.classList.add('chat-actions');
    actionDiv.innerHTML = `
      <span style="cursor:pointer;">❤️</span>
      <span style="cursor:pointer; margin-left:10px;">👎</span>
      <span style="cursor:pointer; margin-left:10px;">💬</span>
    `;
    messageDiv.appendChild(actionDiv);

    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;

    chatInput.value = '';
  });

  // Sự kiện mở chọn ảnh
  attachBtn.addEventListener('click', () => {
    imageInput.click();
  });

  // Sự kiện chọn ảnh
  imageInput.addEventListener('change', () => {
    const file = imageInput.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = function (e) {
        imageDataURL = e.target.result;
        previewImg.src = imageDataURL;
        imagePreview.classList.remove('hidden');
      };
      reader.readAsDataURL(file);
    }
  });

  // Sự kiện xoá ảnh
  removeImageBtn.addEventListener('click', () => {
    previewImg.src = '';
    imageInput.value = '';
    imagePreview.classList.add('hidden');
    imageDataURL = '';
  });
});
