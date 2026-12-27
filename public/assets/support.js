const form = document.querySelector("#support-form");
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = document.querySelector("#support-submit");
  const status = document.querySelector("#support-status");
  button.disabled = true;
  status.textContent = "Mengirim permintaan...";
  try {
    const response = await fetch("/api/support", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        category: document.querySelector("#support-category").value,
        message: document.querySelector("#support-message").value,
        contact: document.querySelector("#support-contact").value
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "Permintaan tidak dapat dikirim.");
    status.textContent = data.message + " Referensi: " + data.ticketReference;
    form.reset();
  } catch (error) { status.textContent = error.message; }
  finally { button.disabled = false; }
});