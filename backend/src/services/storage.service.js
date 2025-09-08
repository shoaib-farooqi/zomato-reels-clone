const ImageKit = require("imagekit");

const imagekit = new ImageKit({
    publicKey: process.env.IMAGE_PUBLIC_KEY,
    privateKey: process.env.IMAGE_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

 async function uploadFile(file, fileName) {
    const result = await imagekit.upload({
        file: file, 
        fileName: fileName
    });
    return result;
 }

module.exports = {
    uploadFile
}