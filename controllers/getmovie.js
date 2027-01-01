const moviemodel=require('./../models/movie')
const commentmodel=require('./../models/comment')

module.exports.getmovie=async(req,res)=>{
    try{
        const {id}=req.params
        const page=Math.max(parseInt(req.query.page)||1,1)
        const limit=Math.min(Math.max(parseInt(req.query.limit)||10,1),50)

        const movie=await moviemodel.findOne({
            _id:id,
            status:'published'
        })

        if(!movie){
            return res.status(404).json({
                success:false,
                message:'فیلم مورد نظر پیدا نشد'
            })
        }

        const totalcomments=await commentmodel.countDocuments({
            movie:id
        })

        const comments=await commentmodel.find({
            movie:id
        })
        .populate('user','name lastname avatar')
        .sort({createdAt:-1})
        .skip((page-1)*limit)
        .limit(limit)

        return res.status(200).json({
            success:true,
            movie,
            rating:{
                averageRating:movie.averageRating,
                ratingsCount:movie.ratingsCount
            },
            comments,
            pagination:{
                totalcomments,
                currentpage:page,
                totalpages:Math.ceil(totalcomments/limit),
                limit
            }
        })

    }catch(err){
        console.log(err)
        return res.status(500).json({
            success:false,
            message:'خطای سرور'
        })
    }
}