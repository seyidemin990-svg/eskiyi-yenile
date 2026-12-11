const form = document.querySelector("#deviceForm");
const status = document.querySelector("#formStatus");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const submission = Object.fromEntries(data.entries());

  const requests = JSON.parse(localStorage.getItem("eskiyi-yenile-requests") || "[]");
  requests.push({ ...submission, createdAt: new Date().toISOString() });
  localStorage.setItem("eskiyi-yenile-requests", JSON.stringify(requests));

  status.textContent = "Başvurun alındı. En kısa sürede sizinle iletişime geçeceğiz.";
  form.reset();
});
