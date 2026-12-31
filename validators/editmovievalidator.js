
const {body}=require('express-validator')

const editmovievalidator=[
    body('title')
        .optional()
        .trim()
        .notEmpty().withMessage('عنوان فیلم نمی‌تواند خالی باشد'),

    body('description')
        .optional()
        .trim()
        .notEmpty().withMessage('توضیحات فیلم نمی‌تواند خالی باشد'),

    body('releaseYear')
        .optional()
        .isInt({min:1888,max:new Date().getFullYear()})
        .withMessage('سال انتشار معتبر نیست'),

    body('duration')
        .optional()
        .isInt({min:1})
        .withMessage('مدت زمان فیلم باید بیشتر از صفر باشد'),

    body('language')
        .optional()
        .trim()
        .notEmpty().withMessage('زبان فیلم نمی‌تواند خالی باشد'),

    body('country')
        .optional()
        .trim()
        .notEmpty().withMessage('کشور نمی‌تواند خالی باشد'),

    body('trailer')
        .optional()
        .isURL().withMessage('آدرس تریلر معتبر نیست'),

    body('genres')
        .optional(),

    body('tags')
        .optional(),

    body('creators')
        .optional()
]

module.exports=editmovievalidator
