const fs = require('fs');
const readFileAsync = (filePath) => {
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            console.error("Error reading this file :", err);
            return;
        }
        console.log("File Contents :");
        console.log(data);
    })
}
const writeFileSynch = (filePath, content) => {
    try {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log("File written successfully");
    }
    catch (err) {
        console.error("Error writing this file : ", err);
    }
}

const readFileSync = (filePath) => {
    try {
        const content = fs.readFileSync(filePath, 'utf-8');
        console.log("File Read sync successfully");
        console.log("Content read sync :", content);
        return content;

    }
    catch (err) {
        console.error("Error reading this file : ", err);
    }
}

const writeFileAsync = (filePath, content) => {
    fs.writeFile(filePath, content, 'utf-8', (err, data) => {
        if (err) {
            console.error("Error writing file :", err);
            return;
        }
        console.log("File written successfully");
        console.log(data);
    })
}

// const copyFileAsync = (source, destination) => {
//     const sourceContent = readFileAsync(source);
//     console.log("Content to copy :", sourceContent);
//     if (sourceContent) {
//         writeFileAsync(destination, sourceContent);
//     }
// }

const copyFileSync = (source, destination) => {
    const sourceContent = readFileSync(source);
    console.log("Content to source :", source);
    console.log("Content to dest :", destination);
    console.log("Content to copy :", sourceContent);
    if (sourceContent) {
        writeFileSynch(destination, sourceContent);
    }
}
module.exports = {
    readFileAsync,
    readFileSync,
    writeFileSynch,
    writeFileAsync,
    //copyFileAsync,
    copyFileSync
}