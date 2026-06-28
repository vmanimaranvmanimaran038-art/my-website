const canvas=document.getElementById("canvas");

const ctx=canvas.getContext("2d");


let particles=[];


function resize(){

    canvas.width=window.innerWidth;

    canvas.height=window.innerHeight;

}


resize();

window.onresize=resize;



let color="#00ffff";

let glitterPower=8;



document
.getElementById("colorPicker")
.oninput=e=>{

    color=e.target.value;

};



document
.getElementById("glitter")
.oninput=e=>{

    glitterPower=e.target.value;

};




// Particle object

class Particle{


constructor(x,y){

    this.x=x;
    this.y=y;


    this.size=Math.random()*8+2;


    this.speedX=(Math.random()-0.5)*6;

    this.speedY=(Math.random()-0.5)*6;


    this.life=100;


    this.alpha=1;



    this.angle=Math.random()*Math.PI*2;


}


update(){

    this.angle+=0.05;


    this.x += this.speedX + Math.sin(this.angle)*1.5;


    this.y += this.speedY + Math.cos(this.angle)*1.5;


    this.life-=1;


    this.alpha=this.life/100;


    this.size*=0.98;


}



draw(){


    ctx.save();


    ctx.globalAlpha=this.alpha;


    ctx.shadowBlur=30;


    ctx.shadowColor=color;



    let gradient=
    ctx.createRadialGradient(
        this.x,
        this.y,
        0,
        this.x,
        this.y,
        this.size*3
    );



    gradient.addColorStop(0,"white");

    gradient.addColorStop(0.3,color);

    gradient.addColorStop(1,"transparent");



    ctx.fillStyle=gradient;



    ctx.beginPath();


    ctx.arc(
        this.x,
        this.y,
        this.size*2,
        0,
        Math.PI*2
    );


    ctx.fill();


    ctx.restore();

}



}



// create liquid

function createFluid(x,y){


    for(let i=0;i<glitterPower;i++){


        particles.push(
            new Particle(x,y)
        );


    }


}





// animation

function animate(){


    ctx.fillStyle="rgba(0,0,0,0.15)";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );



    particles.forEach((p,index)=>{


        p.update();

        p.draw();



        if(p.life<=0){

            particles.splice(index,1);

        }


    });



    requestAnimationFrame(animate);


}


animate();





// Mouse support


canvas.addEventListener(
"mousemove",
function(e){

    if(e.buttons){

        createFluid(
            e.clientX,
            e.clientY
        );

    }

});




// Touch support


canvas.addEventListener(
"touchmove",
function(e){


    e.preventDefault();



    for(let touch of e.touches){


        createFluid(
            touch.clientX,
            touch.clientY
        );


    }


},
{
    passive:false
});





// Touch start

canvas.addEventListener(
"touchstart",
function(e){


    for(let touch of e.touches){


        createFluid(
            touch.clientX,
            touch.clientY
        );


    }


});





function clearCanvas(){


    particles=[];


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


}