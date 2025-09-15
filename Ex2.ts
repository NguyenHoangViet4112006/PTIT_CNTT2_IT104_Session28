type callback=()=> void
function delayedCallback(callback: callback, delay: number): void{
    setTimeout(()=>{
        callback();
    }, delay)
}
delayedCallback(()=>{
    console.log("sau 2 giay");
},2000)