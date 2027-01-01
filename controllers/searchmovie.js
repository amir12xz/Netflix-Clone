const moviemodel=require('./../models/movie')
const searchhistorymodel=require('./../models/searchhistory')
const jwt=require('jsonwebtoken')

module.exports=async(req,res)=>{
    try{
        const {q}=req.query

        if(!q||!q.trim()){
            return res.status(400).json({
                success:false,
                message:'عبارت جستجو الزامی است'
            })
        }

        const page=Math.max(Number(req.query.page)||1,1)
        const limit=Math.min(Math.max(Number(req.query.limit)||20,1),50)

        const search=new RegExp(
            q.trim().replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),
            'i'
        )

        const filter={
            title:search,
            status:'published'
        }

        const totalmovies=await moviemodel.countDocuments(filter)

        const movies=await moviemodel.find(filter)
            .sort({createdAt:-1})
            .skip((page-1)*limit)
            .limit(limit)

      
        const token=req.cookies.token

        if(token){
            try{
                const decoded=jwt.verify(token,process.env.JWT)

                await searchhistorymodel.create({
                    user:decoded.id,
                    query:q.trim(),
                    clickedMovie:null
                })
            }catch(err){
             
            }
        }

        return res.status(200).json({
            success:true,
            movies,
            pagination:{
                totalmovies,
                currentpage:page,
                totalpages:Math.ceil(totalmovies/limit),
                limit
            }
        })

    }catch(err){
        return res.status(500).json({
            success:false,
            message:'خطای سرور'
        })
    }
}