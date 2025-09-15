type Callback=(num: number)=>void;
function processArray(arr: number[], callback: Callback): void{
    arr.forEach((num, index)=>{
        setTimeout(()=>{
            callback(num);
        }, (index+1)*1000);
    });
}
processArray([1,2,3,4],(num)=>{
    console.log("Phan tu thu: ", num);
})