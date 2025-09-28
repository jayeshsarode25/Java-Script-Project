window.addEventListener("mousemove",function(details){
    var rect = document.querySelector("#react");

    var xval = gsap.utils.mapRange(
        0,
        window.innerWidth, //it for calculate window screen allover width 
        200 + rect.getBoundingClientRect().width / 2,  //here he can half the window screen width in left side
        window.innerWidth - (200 + rect.getBoundingClientRect().width / 2),    //here he can half the window screen width in right side
        details.clientX
    );
    gsap.to('#react',{
        left: xval,
        
    });
});