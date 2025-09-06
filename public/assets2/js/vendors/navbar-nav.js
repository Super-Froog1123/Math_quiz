document.addEventListener("DOMContentLoaded", function() {
    const s = window.location.href,
        e = document.querySelectorAll(".sidenav .nav-link");
    document.querySelectorAll(".nav-collapse");
    const a = document.getElementById("sidenav");
    var t = document.querySelector('[data-bs-target="#sidenav"]');

    function l() {
        let t = !1;
        e.forEach(e => {
            var a;
            e.classList.remove("active"), e.href === s && (e.classList.add("active"), t = !0, localStorage.setItem("activeLink", e.href), (a = e.closest(".collapse navbar-collapse .collapse")) && (a.classList.add("show"), a = a.previousElementSibling) && a.hasAttribute("aria-expanded") && a.setAttribute("aria-expanded", "true"), a = e.closest(".nav-collapse")) && (e = a.querySelector(".nav-sub-link")) && (e.classList.add("active"), (a = a.querySelector(" .collapse")) && a.classList.add("show"), e.setAttribute("aria-expanded", "true"))
        }), t || localStorage.removeItem("activeLink")
    }
    const c = localStorage.getItem("activeLink");
    c && e.forEach(e => {
        var a;
        e.href === c && (e.classList.add("active"), (a = e.closest(".collapse navbar-collapse .collapse")) && (a.classList.add("show"), a = a.previousElementSibling) && a.hasAttribute("aria-expanded") && a.setAttribute("aria-expanded", "true"), a = e.closest(".nav-collapse")) && (e = a.querySelector(".nav-link")) && (e.classList.add("active"), (a = a.querySelector(".collapse navbar-collapse .collapse")) && a.classList.add("show"), e.setAttribute("aria-expanded", "true"))
    }), t && t.addEventListener("click", function() {
        setTimeout(function() {
            !a.classList.contains("show") ? e.forEach(e => {
                e.classList.contains("active") && (e = e.closest(".collapse navbar-collapse .collapse")) && (e.classList.add("show"), e = e.previousElementSibling) && e.hasAttribute("aria-expanded") && e.setAttribute("aria-expanded", "true")
            }) : l()
        }, 300)
    }), l()
});