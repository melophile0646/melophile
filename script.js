const unlockButton = document.getElementById("unlockBtn");
const statusText = document.getElementById("status");

unlockButton.addEventListener("click", () => {
  const destination = window.UNLOCK_DESTINATION;

  if (!destination || destination === "https://example.com") {
    statusText.textContent = "Set your real destination URL in config.js first.";
    return;
  }

  try {
    const url = new URL(destination);
    if (!["http:", "https:"].includes(url.protocol)) throw new Error("Invalid URL");
    statusText.textContent = "Opening your link…";
    window.location.href = url.toString();
  } catch {
    statusText.textContent = "The destination link in config.js is not a valid URL.";
  }
});
