const creatormodel = require('./../models/creator')

module.exports.searchcreators = async (req, res, next) => {
    try {
        const {name}=req.query

        if (!name||!name.trim()) {
            return res.status(400).json({
                success:false,
                message:'نام فرد را وارد کنید'
            })
        }

        const creators=await creatormodel.find({
            name:{
                $regex:name.trim(),
                $options:'i'
            }
        }).select('name role avatar').limit(20)
        return res.status(200).json({
            success:true,
            count:creators.length,
            creators
        })

    }catch(err){
        return res.status(500).json({
        success:false,
        message:'مشکل سرور'
       }) 
    }
}