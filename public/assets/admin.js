let adminToken = "";
let adminRole = "";
const status = document.querySelector("#admin-status");
async function adminRequest(url, options = {}) {
  const response = await fetch(url, {
    ...options, headers: { ...(options.headers || {}), Authorization: "Bearer " + adminToken }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Permintaan admin gagal.");
  return data;
}
document.querySelector("#admin-login").addEventListener("submit", async (event) => {
  event.preventDefault();
  adminToken = document.querySelector("#admin-token").value;
  try {
    let data;
    try {
      data = await adminRequest("/api/admin?view=summary");
      adminRole = data.role;
      document.querySelector("#admin-summary").textContent = JSON.stringify(data.summary, null, 2);
    } catch (summaryError) {
      data = await adminRequest("/api/admin?view=support");
      adminRole = data.role;
      document.querySelector("#admin-summary").textContent = "Ringkasan operasional tidak diizinkan untuk role ini.";
    }
    document.querySelector("#admin-workspace").classList.remove("hidden");
    status.textContent = "Terautentikasi sebagai role " + adminRole + ".";
    document.querySelector("#load-tickets").disabled = adminRole === "ops";
    document.querySelector("#load-tickets").title = adminRole === "ops" ? "Role ops tidak memiliki akses ke tiket bantuan." : "";
  } catch (error) {
    adminToken = ""; adminRole = ""; document.querySelector("#admin-token").value = ""; status.textContent = error.message;
  }
});
document.querySelector("#admin-logout").addEventListener("click", () => {
  adminToken = ""; document.querySelector("#admin-token").value = "";
  document.querySelector("#admin-workspace").classList.add("hidden");
  document.querySelector("#admin-summary").textContent = "";
  document.querySelector("#ticket-list").replaceChildren();
  status.textContent = "Token dihapus dari memori halaman.";
});
document.querySelector("#load-summary").addEventListener("click", async () => {
  try {
    const data = await adminRequest("/api/admin?view=summary");
    document.querySelector("#admin-summary").textContent = JSON.stringify(data.summary, null, 2);
  } catch (error) { status.textContent = error.message; }
});
document.querySelector("#load-tickets").addEventListener("click", async () => {
  const list = document.querySelector("#ticket-list"); list.replaceChildren();
  try {
    const data = await adminRequest("/api/admin?view=support");
    for (const ticket of data.tickets) {
      const row = document.createElement("article");
      row.className = "privacy-card";
      const title = document.createElement("strong");
      title.textContent = ticket.category + " · " + ticket.status;
      const ref = document.createElement("p"); ref.textContent = ticket.ticketId;
      const open = document.createElement("button"); open.type = "button"; open.className = "button secondary button-small"; open.textContent = "Buka pesan";
      open.addEventListener("click", () => openTicket(ticket.ticketId));
      row.append(title, ref, open); list.append(row);
    }
  } catch (error) { status.textContent = error.message; }
});
async function openTicket(id) {
  const detail = document.querySelector("#ticket-detail");
  try {
    const data = await adminRequest("/api/admin?view=ticket&id=" + encodeURIComponent(id));
    detail.classList.remove("hidden"); detail.replaceChildren();
    const heading = document.createElement("strong"); heading.textContent = "Isi permintaan · " + data.ticket.category;
    const message = document.createElement("p"); message.textContent = data.ticket.message;
    const contact = document.createElement("p"); contact.textContent = data.ticket.contact || "Tidak ada kontak balasan.";
    const statusSelect = document.createElement("select");
    for (const value of ["open", "in_progress", "resolved", "closed"]) {
      const option = document.createElement("option"); option.value = value; option.textContent = value;
      option.selected = value === data.ticket.status; statusSelect.append(option);
    }
    const save = document.createElement("button"); save.type = "button"; save.className = "button secondary"; save.textContent = "Simpan status";
    save.addEventListener("click", async () => {
      try {
        await adminRequest("/api/admin?view=support", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ticketId: id, status: statusSelect.value })
        });
        status.textContent = "Status tiket diperbarui.";
      } catch (error) { status.textContent = error.message; }
    });
    detail.append(heading, message, contact, statusSelect, save);
  } catch (error) { status.textContent = error.message; }
}