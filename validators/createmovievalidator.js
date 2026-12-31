
const {body}=require('express-validator')

const createmovievalidator=[
    body('title')
        .trim()
        .notEmpty().withMessage('عنوان فیلم الزامی است'),

    body('description')
        .trim()
        .notEmpty().withMessage('توضیحات فیلم الزامی است'),

    body('releaseYear')
        .notEmpty().withMessage('سال انتشار الزامی است')
        .isInt({min:1888,max:new Date().getFullYear()})
        .withMessage('سال انتشار معتبر نیست'),

    body('duration')
        .notEmpty().withMessage('مدت زمان فیلم الزامی است')
        .isInt({min:1})
        .withMessage('مدت زمان فیلم باید بیشتر از صفر باشد'),

    body('language')
        .trim()
        .notEmpty().withMessage('زبان فیلم الزامی است'),

    body('country')
        .optional()
        .trim()
        .notEmpty().withMessage('کشور نمی‌تواند خالی باشد'),

    body('trailer')
        .optional()
        .isURL().withMessage('آدرس تریلر معتبر نیست'),

    body('genres')
        .notEmpty().withMessage('ژانر فیلم الزامی است'),

    body('tags')
        .optional(),

    body('creators')
        .notEmpty().withMessage('عوامل فیلم الزامی هستند')
]

module.exports=createmovievalidator
