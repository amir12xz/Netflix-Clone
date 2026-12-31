const creatormodel=require('./../models/creator')

module.exports=async(req, res)=>{
    try {
        const creators=await creatormodel.find().select('name role avatar')

        return res.status(200).json({
            success:true,
            creators
        })

    } catch (error) {
       return res.status(500).json({
        success:false,
        message:'مشکل سرور'
       })
    }
}