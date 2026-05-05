function addCloseButton(li) {
  const span = document.createElement("span");
  span.className = "close";
  span.innerHTML = "\u00D7";

  span.onclick = function (e) {
    e.stopPropagation();
    li.remove();
  };

  li.appendChild(span);
}

const list = document.getElementById("myUL");

list.addEventListener("click", function (e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
  }
});

function newElement() {
  const input = document.getElementById("myInput");
  const value = input.value.trim();

  if (value === "") {
    alert("Please enter a task");
    return;
  }

  const li = document.createElement("li");
  li.textContent = value;

  addCloseButton(li);
  list.appendChild(li);

  input.value = "";
}

document.getElementById("myInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    newElement();
  }
});