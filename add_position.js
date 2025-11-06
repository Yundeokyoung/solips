let positionCount = 1;

document.getElementById("add_position_btn").addEventListener("click", function () {
  positionCount++;
  addNewPosition(positionCount);
});

function addNewPosition(count) {
  const list = document.getElementById("list");

  const newBlock = document.createElement("div");
  newBlock.classList.add("recruitment_block");
  newBlock.innerHTML = `
    <div class="recruitment">
        <h4 class="text_10">모집 포지션 ${count}</h4>
        <button class="delete_btn" title="삭제"><ion-icon name="close-outline"></ion-icon></button>
        <h4>포지션명</h4>
        <input type="text" class="input-box_6" placeholder="예: 프론트엔드 개발자" />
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
        <input type="text" class="input-box_7" placeholder="스킬을 입력하세요" />
    </div>
    <button class="addbtn">추가</button>
    <div class="details">
        <h4>상세 요구사항</h4>
        <textarea class="textarea_box_2" placeholder="해당 포지션에 대한 상세한 요구사항을 작성해주세요"></textarea>
    </div>
  `;

  newBlock.querySelector(".delete_btn").addEventListener("click", () => {
    newBlock.remove();
    updatePositionNumbers();
  });

  list.appendChild(newBlock);
  updatePositionNumbers();
}

function updatePositionNumbers() {
  const allPositions = document.querySelectorAll(".recruitment_block .text_10");
  allPositions.forEach((el, idx) => {
    el.textContent = `모집 포지션 ${idx + 2}`;
  });
  positionCount = allPositions.length + 1;
}