// gsap.from("nav ul li",{
//     y:-50,
//     duration:1
// })

let tl = gsap.timeline()
tl.from("nav ul li",{
    y:-50,
    duration:0.2,
    stagger:1   // this is special animation feature which is widely used in the list or Array for appearing one by one
})

// Now coming to the scroll trigger
// So why we use the scroll trigger --> we scroll trigger when we have different pages and have animation on different pages so (scroll trigger) ensures that on a single page only that animation triggers and on next page only that page triggers and so on... 

gsap.from(".box0",{
    x:200,
    duration:1,
    
})
    
gsap.from(".box2",{
    x:200,
    duration:1,
    scrollTrigger:".box2"
})

gsap.from(".box3",{
    x:200,
    duration:1,
    scrollTrigger:{
        trigger:".box3",
        scroller:"body",
        scrub:3,          // used to revese  the animation
        markers:true,      // Displays the navigation of the start and end of the animation  
        // start:"0% 50%"   //Can edit also the navigation position
        // end:"50% 30%"    
    }
})