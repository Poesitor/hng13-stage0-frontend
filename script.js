document.addEventListener("DOMContentLoaded", () => {
  // Set current time in milliseconds
  const timeElement = document.querySelector('[data-testid="test-user-time"]');
  if (timeElement) {
    const updateTime = () => {
      timeElement.textContent = Date.now();
      timeElement.classList.add("time-update");
      setTimeout(() => {
        timeElement.classList.remove("time-update");
      }, 500);
    };

    updateTime();
    setInterval(updateTime, 1000);
  }

  // Handle avatar upload
  const avatarInput = document.getElementById("avatar-upload");
  const avatarImg = document.querySelector('[data-testid="test-user-avatar"]');

  if (avatarInput && avatarImg) {
    avatarInput.addEventListener("change", (event) => {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          avatarImg.src = e.target.result; // Set to data URL
        };
        reader.readAsDataURL(file);
      }
    });
  }
});
