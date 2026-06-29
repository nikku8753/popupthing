setTimeout(()=>{
    console.log("helloooo");
    
},2000);
setInterval(()=>{
    console.log("heyyy intervallll");
},1000);
let step=0;
const msg=['login','new email','meeting in 10 mins','neww mssggg😀😀😀😀'];
document.getElementById('btn').onclick=()=>{
  //  alert(msg[step]);
    //step=(step+1)%msg.length;
    setInterval(()=>{
    alert(msg[step]);
    step=(step+1)%msg.length;
   // console.log(msg[step]);
    },1000);
};

/*setInterval(()=>{
   // alert(msg[step]);
    step=(step+1)%msg.length;
    console.log(msg[step]);
},2000);*/