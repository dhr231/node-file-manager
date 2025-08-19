const fs=require('fs');
const readFileAsync=(filePath) => {
    fs.readFile(filePath,'utf8', (err, data) => {
        if(err){
            console.error("Error reading this file :", err);
            return;
        }
        console.log("File Contents :");
        console.log(data);
    })
}
module.exports={
    readFileAsync
}