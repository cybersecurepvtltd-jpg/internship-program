
function goNext() {
  window.location.href = "details.html";
}

const form = document.getElementById("candidateForm");

if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    form.hidden = true;

    const result = document.getElementById("result");
    result.hidden = false;

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}
