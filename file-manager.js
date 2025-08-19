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
const writeFileSynch= (filePath, content) => {
   try{
    fs.writeFileSync(filePath, content, 'utf8');
    console.log("File written successfully");
   }
   catch(err){
    console.error("Error writing this file : ", err);
   }
}
module.exports={
    readFileAsync,
    writeFileSynch
}