const { readFileAsync, writeFileSynch, writeFileAsync, copyFileAsync, copyFileSync, readFileSync } = require('./file-manager.js');

console.log(process.argv);
const filePath=process.argv[3];
const fileIO=process.argv[2];
const content=process.argv[4];
const destination=process.argv[4];
if(!filePath){
    console.log("Please provide a file name.");
    console.log("Usage : node index.js <file fileIO> <file path> <content if write fileIO>");
    process.exit(1);
}
if (fileIO === 'read') {
    if (!filePath) {
        console.log('Please provide a file path for the read fileIO.');
        return;
    }
    readFileSync(filePath);
} else if (fileIO === 'write') {
    if (!filePath || !content) {
        console.log('Please provide a file path and content for the write fileIO.');
        return;
    }
    //writeFileSynch(filePath, content);
    writeFileAsync(filePath, content);
} else if(fileIO === 'copy'){
    if(!filePath || !destination) {
        console.log('Please provide a file path and content for the copy fileIO.');
        return;
    }
    //copyFileAsync(filePath,destination);
    copyFileSync(filePath, destination);
}

else {
    console.log('Invalid fileIO. Please use "read" or "write" or "copy".');
}
