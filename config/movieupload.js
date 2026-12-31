const multer = require('multer')
const path = require('path')

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        if (file.fieldname === 'poster') {
            cb(null, path.join(__dirname, '../public/posters'))
        }

        else if (file.fieldname === 'video') {
            cb(null, path.join(__dirname, '../public/movies'))
        }

        else {
            cb(new Error('فیلد فایل نامعتبر است'))
        }

    },

    filename: (req, file, cb) => {

        const uniqueName = Date.now() + '-' +
            Math.round(Math.random() * 1E9)

        cb(null, uniqueName + path.extname(file.originalname))

    }

})

const fileFilter = (req, file, cb) => {

    if (file.fieldname === 'poster') {

        const allowed = [
            'image/jpeg',
            'image/png',
            'image/webp'
        ]

        if (allowed.includes(file.mimetype))
            return cb(null, true)

    }

    else if (file.fieldname === 'video') {

        const allowed = [
            'video/mp4',
            'video/webm'
        ]

        if (allowed.includes(file.mimetype))
            return cb(null, true)

    }

    cb(new Error('فرمت فایل مجاز نیست'))

}

const upload = multer({

    storage,
    fileFilter,

    limits: {
        fileSize: 1024 * 1024 * 1024
    }

})

module.exports = upload