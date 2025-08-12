document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    document
      .querySelectorAll(".nav-item")
      .forEach((i) => i.classList.remove("active"));
    item.classList.add("active");
  });
});

const addButton = document.getElementById("addButton");
const dropdownPopup = document.getElementById("dropdownPopup");
const buttonFields = document.getElementById("buttonFields");
const buttonList = document.getElementById("buttonList");

const category = document.getElementById("category");
const dropdownPopupCategory = document.getElementById("dropdownPopup-category");

const mediaType = document.getElementById("headerWebsiteType");
const dropdownPopupMediaType = document.getElementById(
  "dropdownPopup-mediaType"
);

let websiteButtons = [];

addButton.addEventListener("click", function (e) {
  dropdownPopup.style.display = "block";
  dropdownPopup.style.left = addButton.offsetLeft + "px";
  dropdownPopup.style.top =
    addButton.offsetTop + addButton.offsetHeight + 6 + "px";
});

category.addEventListener("click", () => {
  dropdownPopupCategory.style.display = "block";
  dropdownPopupCategory.style.left = `${category.offsetLeft}px`;
  dropdownPopupCategory.style.top = `${
    category.offsetTop + category.offsetHeight + 6
  }px`;
});

mediaType?.addEventListener("click", () => {
  dropdownPopupMediaType.style.display = "block";
  dropdownPopupMediaType.style.left = `${mediaType.offsetLeft}px`;
  dropdownPopupMediaType.style.top = `${
    mediaType.offsetTop + mediaType.offsetHeight + 6
  }px`;
});

document.addEventListener("mousedown", (e) => {
  if (!dropdownPopup.contains(e.target) && e.target !== addButton) {
    dropdownPopup.style.display = "none";
  }
  if (!dropdownPopupCategory.contains(e.target) && e.target !== category) {
    dropdownPopupCategory.style.display = "none";
  }
  if (!dropdownPopupMediaType.contains(e.target) && e.target !== category) {
    dropdownPopupMediaType.style.display = "none";
  }
});

document.getElementById("addWebsiteBtn").onclick = function () {
  dropdownPopup.style.display = "none";
  websiteButtons.push({ label: "", url: "" });
  renderWebsiteButtons();
  updatePreview();
};

function renderWebsiteButtons() {
  buttonFields.innerHTML = websiteButtons
    .map(
      (btn, idx) => `

<h2 class="setup-label-btn-view">Call to action</h2>

<div class="btn-row-wrapper">
  <div class="action-btn-row">
    <span class="btn-icon"> ⁘ </span>

    <div class="btn-field">
      <label class="btn-label">Button label</label>
      <input type="text" class="input-field-d" placeholder="Visit Now" 
             value="${btn.label}" data-idx="${idx}" data-field="label">
    </div>

    <div class="btn-field">
      <label class="btn-label">URL Type</label>
      <input type="url" class="input-field-d" placeholder="Static" 
             value="${btn.url}" data-idx="${idx}" data-field="url">
    </div>

    <div class="btn-field">
      <label class="btn-label">Website URL</label>
      <input type="url" class="input-field-d" placeholder="zonemedia.co" 
             value="${btn.url}" data-idx="${idx}" data-field="url">
    </div>
  </div>
  <button type="button" class="remove-btn" onclick="removeBtn(${idx})">✕</button>
</div>

<div class="btn-row-wrapper">
  <div class="action-btn-row">
    <span class="btn-icon"> ⁘ </span>

    <div class="btn-field">
      <label class="btn-label">Button label</label>
      <input type="text" class="input-field-d" placeholder="Call Now" 
             value="${btn.label}" data-idx="${idx}" data-field="label">
    </div>

    <div class="btn-field">
      <label class="btn-label">URL Type</label>
      <input type="url" class="input-field-d" placeholder="India +91" 
             value="${btn.url}" data-idx="${idx}" data-field="url">
    </div>

    <div class="btn-field">
      <label class="btn-label">Website URL</label>
      <input type="url" class="input-field-d" placeholder="9999999999" 
             value="${btn.url}" data-idx="${idx}" data-field="url">
    </div>
  </div>
  <button type="button" class="remove-btn" onclick="removeBtn(${idx})">✕</button>
</div>


<div class="btn-row-wrapper">
  <div class="action-btn-row">
    <span class="btn-icon"> ⁘ </span>

    <div class="btn-field">
      <label class="btn-label">Button label</label>
      <input type="text" class="input-field-d" placeholder="Enter button lable here" 
             value="${btn.label}" data-idx="${idx}" data-field="label">
    </div>
  </div>
  <button type="button" class="remove-btn" onclick="removeBtn(${idx})">✕</button>
</div>

  `
    )
    .join("");
  attachInputListeners();
}

function attachInputListeners() {
  Array.from(buttonFields.querySelectorAll("input")).forEach((input) => {
    input.oninput = function () {
      const idx = +this.getAttribute("data-idx");
      const field = this.getAttribute("data-field");
      websiteButtons[idx][field] = this.value;
      updatePreview();
    };
  });
}

window.removeBtn = function (idx) {
  websiteButtons.splice(idx, 1);
  renderWebsiteButtons();
  updatePreview();
};

function updatePreview() {
  const previewContainer = document.querySelector(".preview-container");
  let buttonsHtml = "";
  websiteButtons.map((btn, idx) => {
    buttonsHtml += `
      <div>
        <a href="https://${btn.url}" target="_blank" style="display:inline-block; margin-right:12px; color:#1890ff; text-decoration:none; font-weight:500; border:1px solid #e8e8e8; border-radius:6px; padding:5px 16px; font-size:14px;">
        <img class="preview-image" src="https://wpengine.com/wp-content/uploads/2021/05/optimize-images-1024x681.jpg">
        </a>
        <div class="preview-image-container">
        <p class="preview-text">Dear User! Plz read this information</p>
        <p class="preview-text-sub">Subscribe Now</p>
        <div class="divider"></div>
        <a href="https://zonemedia.co" target="_blank" style="display:block; margin-right:12px; color:#686ffd; text-decoration:none; text-align:center; font-weight:400;">Visit Now</a>    
                <div class="divider"></div>

        <a href="https://${btn.url}" target="_blank" style="display:block; margin-right:12px; color:#686ffd; text-decoration:none;  text-align:center; font-weight:400;">call now</a>
        </div>
        <P>${btn.label}</p>
            </div>
      `;
  });
  previewContainer.innerHTML = `
    ❐ ⋅ 04:32 pm
    ${
      buttonsHtml ||
      '<div style="color:#b8b8b8; margin-top:8px;">No buttons added yet.</div>'
    }
  `;
}

updatePreview();

const headerSection = document.querySelector(".header-section-pop");
let headerWebsiteField = null;

document.getElementById("addWebsiteBtn").onclick = function () {
  dropdownPopup.style.display = "none";

  websiteButtons.push({ label: "", url: "" });
  renderWebsiteButtons();
  updatePreview();

  if (!headerWebsiteField) {
    headerWebsiteField = document.createElement("div");
    headerWebsiteField.classList.add("header-website-wrapper");

    headerWebsiteField.innerHTML = `
            <div style="margin-top:12px; display:flex; align-items:center; gap:12px;">
               
                    <select class="input-field" placeholder="https://example.com" id="headerWebsiteInput">
                        <option value="">Image</option>
                        <option value="">Vedio</option>
                        <option value="">Document</option>
                        <option value="">Location</option>
                        </select>
                   
                
                   
                    <input value="image.png" class="setup-template-select" id="headerWebsiteType" disabled></input>
                   
            </div>
        `;

    headerSection.appendChild(headerWebsiteField);
  }
};
