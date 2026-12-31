const jwt=require('jsonwebtoken')
const usermodel=require('./../models/user')
const moviemodel=require('./../models/movie')
const creatormodel=require('./../models/creator')
const mongoose=require('mongoose')

module.exports=async(req,res,next)=>{
    try {
        const token=req.cookies.token
        const id = req.params.id
        if (!token) {
            return res.status(401).json({
                success:false,
                message:'لطفاً وارد حساب کاربری شوید'
            })
        }

        const decode=jwt.verify(token, process.env.JWT)
        const user=await usermodel.findById(decode.id)

        if (!user){
            return res.status(404).json({
                success:false,
                message:'کاربر پیدا نشد'
            })
        }

        if(user.role!=='admin'&&user.role!=='creator') {
            return res.status(403).json({
                success:false,
                message:'شما دسترسی به این بخش را ندارید'
            })
        }

        let movie

        if (user.role==='admin') {
            movie=await moviemodel.findById(id)
        } else {
            movie = await moviemodel.findOne({
                _id:id,
                createdBy:user._id
            })
        }

        if (!movie) {
            return res.status(404).json({
                success:false,
                message:'فیلم پیدا نشد'
            })
        }

        const{
            title,
            description,
            releaseYear,
            duration,
            genres,
            language,
            country,
            trailer,
            creators,
            tags,
            status
        }=req.body

  
        if (title !==undefined) movie.title = title
        if (description !== undefined) movie.description = description
        if (releaseYear !== undefined) movie.releaseYear = releaseYear
        if (duration !== undefined) movie.duration = duration
        if (language !== undefined) movie.language = language
        if (country !== undefined) movie.country = country
        if (trailer !== undefined) movie.trailer = trailer

        try {
            if (genres!==undefined){
                movie.genres=JSON.parse(genres)
            }

            if (creators!==undefined) {
                movie.creators=JSON.parse(creators)
            }

            if (tags!==undefined){
                movie.tags=JSON.parse(tags)
            }

        }catch{
            return res.status(400).json({
                success:false,
                message:'فرمت اطلاعات آرایه‌ای نامعتبر است'
            })
        }

        if (creators!==undefined){

            if (!Array.isArray(movie.creators)||movie.creators.some(id=>!mongoose.Types.ObjectId.isValid(id))){
                return res.status(400).json({
                    success:false,
                    message:'شناسه یکی از افراد نامعتبر است'
                })
            }

            const uniqueCreators=[
                ...new Set(movie.creators.map(id =>id.toString()))
            ]

            if (uniqueCreators.length!==movie.creators.length){
                return res.status(400).json({
                    success:false,
                    message:'افراد تکراری انتخاب شده‌اند'
                })
            }

            const existingCreators=await creatormodel.find({
                _id:{$in:movie.creators }
            })

            if (existingCreators.length !== uniqueCreators.length) {
                return res.status(400).json({
                    success:false,
                    message:'بعضی از افراد در دیتابیس وجود ندارند'
                })
            }
        }

    
        if (req.files?.poster?.[0]) {
            movie.poster=`/posters/${req.files.poster[0].filename}`
        }

     
        if (req.files?.video?.[0]){
            movie.videoUrl=`/movies/${req.files.video[0].filename}`
        }

    
        if (status!==undefined) {

            if (user.role!=='admin') {
                return res.status(403).json({
                    success:false,
                    message:'فقط ادمین اجازه تغییر وضعیت فیلم را دارد'
                })
            }

            movie.status=status
        }

        await movie.save()

        return res.status(200).json({
            success:true,
            message:'فیلم با موفقیت ویرایش شد',
            movie
        })

    }catch(err){

        if (
            err.name==='TokenExpiredError'||
            err.name==='JsonWebTokenError'
        ) {
            res.clearCookie('token')

            return res.status(401).json({
                success:false,
                message:'از حساب کاربری خارج شدید'
            })
        }
    }
}