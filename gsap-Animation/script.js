
gsap.to(".box", {      //Using (to) means the animation changing from one place to another (not retrun to its original postion)


  x: 200,        //we don't have to write the units in the gsap manually writing only the value
  y: 300,
  duration: 1,
  delay: 1,
  backgroundColor: "red",
  rotate: 90,
  repeat: -1,    // Runs the animation infinite time
  yoyo: true,    // Return back (just like throwing the ball on the wall)

});

gsap.from(".box1", {       // And using (from) creates the animation and returns to its original postion
    
  x: 300,
  duration: 1,

});

// Now coming to the timeline ---> (like when we have to animate the first box or div then the second one then so on...)

let tl = gsap.timeline();
tl.to(".box", {

  x: 800,
  duration: 1,

});

tl.to(".box1", {
  x: 800,
  duration: 1,

});

let t2 = gsap.timeline()
t2.from("nav ul li",{
    y:-50,
    duration:0.2,
    stagger:1   // this is special animation feature which is widely used in the list or Array for appearing one by one
})
