const multer=require('multer')
const path=require('path')

const storage=multer.diskStorage({
    destination:(req, file, cb)=>{
        cb(null,path.join(__dirname,'../public/profiles'))
    },
    filename: (req,file,cb)=>{
        const uniqueName=Date.now() + '-' + Math.round(Math.random()*1E9)
        cb(null,uniqueName+path.extname(file.originalname))
    }
})

const fileFilter=(req, file, cb)=>{

    const allowedTypes=['image/jpeg','image/png','image/webp']

    if(allowedTypes.includes(file.mimetype)){
        cb(null, true)
    } else {
        cb(new Error('فرمت تصویر مجاز نیست'))
    }
}

const upload=multer({
    storage,
    fileFilter,
    limits:{
        fileSize: 2 * 1024 * 1024
    }
})

module.exports=upload
