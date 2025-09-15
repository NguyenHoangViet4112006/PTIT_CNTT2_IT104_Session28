type Callback=(num: number)=>void;
function displayNumbers(delay: number, callback: Callback): void{
    let curr=1;
    setInterval(()=>{
        callback(curr);
        curr++
    }, delay);
}
displayNumbers(1000,(num)=>{
    console.log("So thu tu: ", num);
});