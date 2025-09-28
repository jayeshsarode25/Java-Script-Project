var rect = document.querySelector("#rec");


rect.addEventListener("mousemove", function(datails){
    var reatanglelocation = rect.getBoundingClientRect();
    var insideval = datails.clientx - reatanglelocation.left;

    if(insideval < reatanglelocation.width / 2){
        var redColor = gsap.utils.mapRange(
            0,
            reatanglelocation.width / 2,
            255,
            0,
            insideval
        );
        gsap.to(rect,{
            backgroundColor: `rgb(${redColor}, 0, 0)`,
            ease: Power4,
        });
    } else{
        var blueColor = gsap.utils.mapRange(
            reatanglelocation.width / 2,
            reatanglelocation.width ,
            0,
            255,
            insideval,
        );
        gsap.to(rect,{
            backgroundColor: `rgb(0,0,${blueColor})`,
            ease: Power4,
        });
    }
});

rect.addEventListener("mouseleave", function(){
    gsap.to(rect,{
        backgroundColor : "white",
    });
});