//****** عناصر HTML*******//
const siteName = document.getElementById("siteName");
const siteURL = document.getElementById("siteURL");
const addBtn = document.getElementById("addBtn");
const tableBody = document.getElementById("tableBody");
const validationModal = document.getElementById("validationModal");
const validationList = document.getElementById("validationList");

let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
// ...

//*********/ عرض البيانات المخزنة**********//
displayData();

addBtn.addEventListener("click", function () {
  const name = siteName.value.trim();
  const url = siteURL.value.trim();

  let errors = [];


  if (name.length < 3) {
    errors.push("Site name must contain at least 3 characters");
  }


  if (!validateURL(url)) {
    errors.push("Site URL must be a valid one (e.g., https://example.com)");
  }


  if (errors.length > 0) {
    showValidationModal(errors);
    return;
  }

  const formattedURL = url.startsWith('http') ? url : `https://${url}`;

  const bookmark = { name, url: formattedURL };
  bookmarks.push(bookmark);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  clearInputs();
  displayData();
});

// *****حذف موقع******//
function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayData();
}

// *****عرض البيانات في الجدول*******//
function displayData() {
  let rows = "";
  bookmarks.forEach((b, i) => {
    rows += `
      <tr>
        <td>${i + 1}</td>
        <td>${b.name}</td>
        <td><a href="${b.url}" target="_blank"><button class="visit-btn">Visit</button></a></td>
        <td><button onclick="deleteBookmark(${i})" class="delete-btn">Delete</button></td>
      </tr>
    `;
  });
  tableBody.innerHTML = rows;
}



function clearInputs() {
  siteName.value = "";
  siteURL.value = "";
}

//****** التحقق من صحة الـ URL*******//
function validateURL(url) {
  const pattern = /^(https?:\/\/)?([\w\-]+\.)+[\w\-]+(\/[\w\-]*)*$/;
  return pattern.test(url);
}

//*****عرض رسالة الخطأ******//
function showMsg(text) {
  msg.textContent = text;
  setTimeout(() => (msg.textContent = ""), 3000);
}


function showValidationModal(errors) {
  let listItems = errors.map(error =>
    `<li><i class="fa-solid fa-circle-exclamation"></i> ${error}</li>`
  ).join('');

  validationList.innerHTML = listItems;
  validationModal.style.display = "flex";
}


function closeModal() {
  validationModal.style.display = "none";
}

//*****************************************************************************************************************************//