window.onload = function() {
    const container = document.querySelector(".container");
    const circle = document.querySelector(".circle");

    container.addEventListener("mousemove", function(event) {

        let xAxis = event.pageX - 100;
        let yAxis = event.pageY - 110;

  
        let s = "translate(" + xAxis + "px, " + yAxis + "px)";
        // Смещение фона в противоположную сторону
        let s1 = "left " + (event.pageX / -1) + "px top " + (event.pageY / -1) + "px";

        circle.style.transform = s;
        circle.style.backgroundPosition = s1;
    });
};