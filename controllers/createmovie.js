const jwt=require('jsonwebtoken')
const mongoose=require('mongoose')
const usermodel=require('./../models/user')
const moviemodel=require('./../models/movie')
const creatormodel=require('./../models/creator')

module.exports=async(req,res,next)=>{
try{
    const token=req.cookies.token

    if(!token){
        return res.status(401).json({
            success:false,
            message:'لطفا وارد حساب کاربری شوید'
        })
    }

    const decode=jwt.verify(token,process.env.JWT)
    const user=await usermodel.findById(decode.id)

    if(!user){
        return res.status(404).json({
            success:false,
            message:'کاربر پیدا نشد'
        })
    }

    if(user.isActive===false){
        return res.status(403).json({
            success:false,
            message:'حساب کاربری شما غیرفعال است'
        })
    }

    if(user.role!=='creator'){
        return res.status(403).json({
            success:false,
            message:'فقط کریتورها اجازه ثبت فیلم دارند'
        })
    }

    const{title,description,releaseYear,duration,genres,language,country,trailer,creators,tags}=req.body

    if(!req.files?.poster?.[0]){
        return res.status(400).json({
            success:false,
            message:'لطفا پوستر فیلم را وارد کنید'
        })
    }

    let parsedCreators
    let parsedGenres
    let parsedTags

    try{
        parsedCreators=JSON.parse(creators)
        parsedGenres=JSON.parse(genres)
        parsedTags=JSON.parse(tags)
    }catch{
        return res.status(400).json({
            success:false,
            message:'فرمت اطلاعات آرایه‌ای نامعتبر است'
        })
    }

    if(!Array.isArray(parsedCreators)||!Array.isArray(parsedGenres)||!Array.isArray(parsedTags)){
        return res.status(400).json({
            success:false,
            message:'اطلاعات ارسالی باید آرایه باشند'
        })
    }

    if(!parsedCreators.every(id=>mongoose.Types.ObjectId.isValid(id))){
        return res.status(400).json({
            success:false,
            message:'شناسه یکی از افراد نامعتبر است'
        })
    }

    const uniqueCreators=[...new Set(parsedCreators)]

    if(uniqueCreators.length!==parsedCreators.length){
        return res.status(400).json({
            success:false,
            message:'افراد تکراری انتخاب شده‌اند'
        })
    }

    const existingCreators=await creatormodel.find({
        _id:{$in:parsedCreators}
    })

    if(existingCreators.length!==parsedCreators.length){
        return res.status(400).json({
            success:false,
            message:'بعضی از افراد انتخاب‌شده در دیتابیس وجود ندارند'
        })
    }

    const poster=`/posters/${req.files.poster[0].filename}`

    const videoUrl=req.files?.video?.[0]
        ?`/movies/${req.files.video[0].filename}`
        :null

    await moviemodel.create({
        title,
        description,
        releaseYear,
        duration,
        genres:parsedGenres,
        language,
        country,
        poster,
        trailer,
        videoUrl,
        creators:parsedCreators,
        tags:parsedTags,
        createdBy:user._id,
    })

    return res.status(201).json({
        success:true,
        message:'فیلم با موفقیت ثبت شد و در انتظار تأیید است'
    })

}catch(err){
    if(err.name==='TokenExpiredError'||err.name==='JsonWebTokenError'){
        res.clearCookie('token')
        return res.status(401).json({
            success:false,
            message:'از حساب کاربری خارج شدید'
        })
    }

}
}