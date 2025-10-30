const addPositionBtn = document.getElementById("add_position_btn");
const parent = addPositionBtn.parentElement;
let positionCount = 1;

function createPositionBlock(index) {
  const block = document.createElement("div");
  block.classList.add("position_block");

  block.innerHTML = `
      <div class="recruitment">
          <h4 class="text_10">모집 포지션 ${index}</h4>
          <h4>포지션명</h4>
          <input type="text" class="input-box_7" placeholder="예: 프론트엔드 개발자">
      </div>
      <div class="personnel">
          <h4>모집인원</h4>
          <select class="select_box_6">
              <option value="1명">1명</option>
              <option value="2명">2명</option>
              <option value="3명">3명</option>
              <option value="4명">4명</option>
              <option value="5명">5명</option>
          </select>
      </div>
      <div class="required_skills">
          <h4>필요 스킬</h4>
          <input type="text" class="input-box_8" placeholder="스킬을 입력하세요">
      </div>
      <button class="addbtn">추가</button>
      <div class="details">
          <h4>상세 요구사항</h4>
          <input type="text" class="input-box_9" placeholder="해당 포지션에 대한 상세한 요구사항을 작성해주세요">
      </div>
      <div id="list"></div>
  `;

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
    block.remove();
    updateTitles();
  });

  block.querySelector(".text_10").appendChild(deleteBtn);

  return block;
}

addPositionBtn.addEventListener("click", () => {
  positionCount++;
  const newBlock = createPositionBlock(positionCount);
  parent.insertBefore(newBlock, addPositionBtn);
});

function updateTitles() {
  const titles = parent.querySelectorAll(".text_10");
  positionCount = titles.length; // 개수 다시 맞춰주기
  titles.forEach((title, i) => {
    title.childNodes[0].textContent = `모집 포지션 ${i + 1}`;
  });
}
