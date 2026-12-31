const express=require('express')
const router=express.Router()
const islogin=require('./../middlewares/islogin')
const createmovie=require('./../controllers/createmovie')
const getyourmovie=require('./../controllers/getyourmovie')
const getmovieforcreator=require('./../controllers/getmovieforcreator')
const checkid=require('./../middlewares/checkobjectid')
const editmovie=require('./../controllers/editmovie')
const deletemovie=require('./../controllers/deletemovie')
const validator=require('./../middlewares/validator')
const createmovievalidator=require('./../validators/createmovievalidator')
const editmovievalidator=require('./../validators/editmovievalidator')
const getmovie=require('./../controllers/getmovie')

router.post('/createmovie',islogin,createmovievalidator,validator,upload.fields([{name:'poster',maxCount:1},{name:'video',maxCount:1}]),createmovie)
router.get('/getyourmovies',islogin,getyourmovie)
router.get('/getmovie/:id',islogin,checkid,getmovieforcreator)
router.post('/editmovie/:id',islogin,editmovievalidator,validator,checkid,upload.fields([{name:'poster',maxCount:1},{ name:'video',maxCount:1}]),editmovie)
router.post('/deletemovie/:id',islogin,checkid,deletemovie)
router.get('/getmovie/:id',islogin,checkid,getmovie)


module.exports=router