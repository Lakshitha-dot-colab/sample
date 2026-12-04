let count = 0;
const button = document.getElementById("action-btn");
const statusBox = document.querySelector(".status-box");

button.addEventListener("click", () => {
  count++;
  statusBox.innerHTML = `
    <p><strong>Current Status:</strong> Button clicked ${count} time(s)!</p>
    <p><strong>Active Branch:</strong> JavaScript from hint is working!</p>
  `;
  button.textContent = `Clicked (${count})`;
});
