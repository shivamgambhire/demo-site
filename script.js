document.getElementById("submitBtn").addEventListener("click", () => {
  const user = document.getElementById("username").value;
  document.getElementById("result").innerText =
    user ? `Welcome ${user}!` : "Please enter username";
});

document.getElementById("alertBtn").addEventListener("click", () => {
  alert("This is a test alert");
});
