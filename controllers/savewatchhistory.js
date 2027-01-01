const watchhistorymodel=require('./../models/watchhistory')
const moviemodel=require('./../models/movie')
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
        const {lastPosition}=req.body
        const movieId=req.params.id

        if(lastPosition===undefined||!Number.isFinite(lastPosition)||lastPosition<0){
            return res.status(400).json({
                success:false,
                message:'موقعیت پخش معتبر نیست'
            })
        }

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

        const history=await watchhistorymodel.findOneAndUpdate(
            {
                user:decoded.id,
                movie:movieId
            },
            {
                $set:{
                    lastPosition:lastPosition,
                    lastWatchedAt:new Date()
                }
            },
            {
                new:true,
                upsert:true,
                runValidators:true
            }
        )

        return res.status(200).json({
            success:true,
            history
        })

    }catch(err){
        if(err.name==='TokenExpiredError'||err.name==='JsonWebTokenError'){
            return res.status(401).json({
                success:false,
                message:'لطفاً مجدداً وارد حساب کاربری خود شوید'
            })
        }

        return res.status(500).json({
            success:false,
            message:'خطای سرور'
        })
    }
}