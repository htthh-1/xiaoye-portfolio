// 读取被点中的卡片，再把内容放到公用的详情弹窗。
const dialog = document.querySelector("#product-dialog");

if (typeof dialog.showModal === "function") {
  document.querySelectorAll(".product-button").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", () => {
      const card = button.closest(".product");
      const detailPhoto = document.querySelector("#detail-photo");

      const productPhoto = card.querySelector(".product-photo");
      detailPhoto.src = productPhoto.src;
      detailPhoto.alt = productPhoto.alt;
      document.querySelector("#detail-name").textContent = card.querySelector("h3").textContent;
      document.querySelector("#detail-spec").textContent = card.querySelector(".spec").textContent;
      document.querySelector("#detail-price").textContent = card.querySelector(".price").textContent;
      document.querySelector("#detail-description").textContent = card.dataset.detail;
      document.querySelector("#detail-storage").textContent = card.dataset.storage;
      dialog.showModal();
    });
  });

  document.querySelector("#detail-order").addEventListener("click", () => {
    dialog.close();
  });
}
