// 支持原生弹窗的浏览器会弹出报名说明。
const signupDialog = document.querySelector("#signup-dialog");

if (typeof signupDialog.showModal === "function") {
  document.querySelectorAll("[data-register]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      signupDialog.showModal();
    });
  });
}
// 关闭按钮交给 <form method="dialog">，普通链接可跳到页底的报名说明。
