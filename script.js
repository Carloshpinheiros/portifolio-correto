const btnmodeToggle = document.getElementById("btnb");


const themeSystem = localStorage.getItem("themeSystem") || "light";
defineCurrentTheme(themeSystem);


btnmodeToggle.addEventListener("click", () => {
  let oldTheme = localStorage.getItem("themeSystem") || "light";
  let newTheme = oldTheme === "light" ? "dark" : "light";

  localStorage.setItem("themeSystem", newTheme);
  defineCurrentTheme(newTheme);
});


function defineCurrentTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
}
