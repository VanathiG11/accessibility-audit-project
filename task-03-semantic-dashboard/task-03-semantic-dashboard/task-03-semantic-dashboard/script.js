
const openButton = document.getElementById("openModal");
const closeButton = document.getElementById("closeModal");
const dialog = document.getElementById("myDialog");

openButton.addEventListener("click", function () {
    dialog.showModal();
});

closeButton.addEventListener("click", function () {
    dialog.close();
});
