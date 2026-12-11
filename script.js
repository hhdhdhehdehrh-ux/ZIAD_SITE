// ===== 1) الوضع الليلي =====
// بنشوف لو الزائر اختار الوضع الليلي قبل كده، ونحفظ اختياره في المتصفح
const themeButton = document.getElementById("theme-button");

// بنغيّر سمة data-theme على <html>، والـ CSS بيتصرف لوحده
function applyTheme(theme) {
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeButton.setAttribute("aria-label", "تبديل الوضع النهاري");
  } else {
    document.documentElement.removeAttribute("data-theme");
    themeButton.setAttribute("aria-label", "تبديل الوضع الليلي");
  }
}

// أول ما الصفحة تفتح: نطبّق الاختيار المحفوظ
applyTheme(localStorage.getItem("theme") || "light");

// لما تدوس على الزرار: نبدّل بين الليل والنهار
themeButton.addEventListener("click", function () {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const next = isDark ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem("theme", next);
});

// ===== 2) السنة في آخر الصفحة =====
// بتتحدث لوحدها كل سنة، مش محتاج تعدلها
document.getElementById("year").textContent = new Date().getFullYear();

// ===== 3) زرار نسخ الإيميل =====
// غيّر الإيميل اللي تحت لنفس الإيميل اللي في index.html
const myEmail = "you@example.com";
const copyButton = document.getElementById("copy-email");

copyButton.addEventListener("click", async function () {
  try {
    await navigator.clipboard.writeText(myEmail);
    copyButton.textContent = "تم النسخ ✓";
  } catch (error) {
    copyButton.textContent = myEmail;
  }

  // نرجّع نص الزرار زي ما كان بعد ثانيتين
  setTimeout(function () {
    copyButton.textContent = "انسخ الإيميل";
  }, 2000);
});
