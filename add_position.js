const addPositionBtn = document.getElementById("add_position_btn");

const container = addPositionBtn.parentElement;

function groupPositionElements(startEl, endEl) {
  const block = document.createElement("div");
  block.classList.add("position_block");

  let current = startEl;
  while (current && current !== endEl) {
    block.appendChild(current);
    current = current.nextElementSibling;
  }
  return block;
}

const firstRecruitment = container.querySelector(".recruitment");
const blockEnd = document.getElementById("add_position_btn");
const firstBlock = groupPositionElements(firstRecruitment, blockEnd);
container.insertBefore(firstBlock, blockEnd);

addPositionBtn.addEventListener("click", () => {
  const blocks = container.querySelectorAll(".position_block");
  const newIndex = blocks.length + 1;

  const newBlock = blocks[0].cloneNode(true);

  newBlock.querySelector(".text_10").textContent = `모집 포지션 ${newIndex}`;

  newBlock.querySelectorAll("input").forEach(input => input.value = "");
  newBlock.querySelectorAll("select").forEach(select => select.selectedIndex = 0);

  const oldDelete = newBlock.querySelector(".delete_btn");
  if (oldDelete) oldDelete.remove();

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.classList.add("delete_btn");
  deleteBtn.style.cssText = `
    background: none;
    border: none;
    color: red;
    font-size: 20px;
    float: right;
    cursor: pointer;
  `;
  deleteBtn.addEventListener("click", () => {
    newBlock.remove();
    updateTitles();
  });

  const title = newBlock.querySelector(".text_10");
  title.appendChild(deleteBtn);

  container.insertBefore(newBlock, addPositionBtn);
});

function updateTitles() {
  const titles = container.querySelectorAll(".text_10");
  titles.forEach((title, index) => {
    title.childNodes[0].textContent = `모집 포지션 ${index + 1}`;
  });
}