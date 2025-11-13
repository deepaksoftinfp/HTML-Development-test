$(function(){
	$('#header').load('shared/header.html');
	$('#footer').load('shared/footer.html');	
});

$(document).ready(function() {
  $("#header").load("shared/header.html", function() {
    console.log("Header loaded!");

    const toggleButton = document.getElementById("menu-toggle");
    const mainNav = document.querySelector(".main-nav");

    if (toggleButton && mainNav) {
      toggleButton.addEventListener("click", () => {
        mainNav.classList.toggle("active");

        const icon = toggleButton.querySelector("i");
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
      });
    } 
  });
});
 
