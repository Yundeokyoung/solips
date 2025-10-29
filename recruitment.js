const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

let positions = JSON.parse(localStorage.getItem("positions")) || [];

function saveToLocal() {
  localStorage.setItem("positions", JSON.stringify(positions));
}

function render() {
  list.innerHTML = "";
  positions.forEach((pos, i) => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
      <h3>${pos.position} (${pos.count})</h3>
      <p><b>필요 스킬:</b> ${pos.skills}</p>
      <p><b>상세 요구사항:</b> ${pos.details}</p>
      <button class="delete-btn" onclick="deletePosition(${i})">삭제</button>
    `;
    list.appendChild(div);
  });
}

function deletePosition(index) {
  positions.splice(index, 1);
  saveToLocal();
  render();
}

addBtn.addEventListener("click", () => {
  const position = document.getElementById("position").value.trim();
  const count = document.getElementById("count").value;
  const skills = document.getElementById("skills").value.trim();
  const details = document.getElementById("details").value.trim();

  if (!position) {
    alert("포지션명을 입력하세요!");
    return;
  }

  const newPosition = { position, count, skills, details };
  positions.push(newPosition);
  saveToLocal();
  render();

  document.getElementById("position").value = "";
  document.getElementById("skills").value = "";
  document.getElementById("details").value = "";
  document.getElementById("count").selectedIndex = 0;
});

render();
