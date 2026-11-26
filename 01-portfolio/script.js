// 找到按钮和最外层的网页标签。
const themeButton = document.querySelector("#theme-toggle");
const page = document.documentElement;
const storageKey = "xiaoye-portfolio-theme";

function showTheme(theme) {
  page.dataset.theme = theme;
  // 按钮文字告诉访客下一次会切到哪个模式。
  themeButton.textContent = theme === "dark" ? "浅色模式" : "深色模式";
}

let theme = "light";
try {
  if (localStorage.getItem(storageKey) === "dark") theme = "dark";
} catch {
  // 浏览器不允许存储时，本次打开的页面仍能切换。
}
showTheme(theme);
themeButton.hidden = false;

themeButton.addEventListener("click", () => {
  theme = theme === "light" ? "dark" : "light";
  showTheme(theme);
  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // 保存失败不影响当前页面显示。
  }
});
