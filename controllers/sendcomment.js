
const commentmodel=require('./../models/comment')
const moviemodel=require('./../models/movie')
const usermodel=require('./../models/user')
const jwt=require('jsonwebtoken')

module.exports=async(req,res)=>{
    try{
        const token=req.cookies.token

        if(!token){
            return res.status(401).json({
                success:false,
                message:'لطفاً وارد حساب کاربری خود شوید'
            })
        }

        const decoded=jwt.verify(token,process.env.JWT)
        const user=await usermodel.findById(decoded.id)

        if(!user||!user.isActive){
            res.clearCookie('token')
            return res.status(401).json({
                success:false,
                message:'لطفاً مجدداً وارد حساب کاربری خود شوید'
            })
        }

        const movieId=req.params.id
        const {text,rating}=req.body

        const movie=await moviemodel.findOne({
            _id:movieId,
            status:'published'
        })

        if(!movie){
            return res.status(404).json({
                success:false,
                message:'فیلم مورد نظر پیدا نشد'
            })
        }

        const comment=await commentmodel.create({
            user:decoded.id,
            movie:movieId,
            text,
            rating
        })

        const result=await commentmodel.aggregate([
            {$match:{movie:movie._id}},
            {$group:{
                _id:null,
                averageRating:{$avg:'$rating'},
                ratingsCount:{$sum:1}
            }}
        ])

        await moviemodel.findByIdAndUpdate(movieId,{
            $set:{
                averageRating:result[0].averageRating,
                ratingsCount:result[0].ratingsCount
            }
        })

        return res.status(201).json({
            success:true,
            message:'کامنت با موفقیت ثبت شد',
            comment,
            averageRating:result[0].averageRating,
            ratingsCount:result[0].ratingsCount
        })

    }catch(err){
        if(err.name==='TokenExpiredError'||err.name==='JsonWebTokenError'){
            res.clearCookie('token')
            return res.status(401).json({
                success:false,
                message:'لطفاً مجدداً وارد حساب کاربری خود شوید'
            })
        }

        if(err.code===11000){
            return res.status(409).json({
                success:false,
                message:'شما قبلاً برای این فیلم کامنت ثبت کرده‌اید'
            })
        }

        return res.status(500).json({
            success:false,
            message:'خطای سرور'
        })
    }
}
