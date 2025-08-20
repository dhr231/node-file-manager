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

const writeFileAsync = (filePath, content) => {
    fs.writeFile(filePath, content, 'utf-8', (err, data) => {
        if(err){
            console.error("Error writing file :", err);
            return;
        }
        console.log("File written successfully");
        console.log(data);
    })
}
module.exports={
    readFileAsync,
    writeFileSynch,
    writeFileAsync
}