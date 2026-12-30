const { body } = require('express-validator');

const nameValidator = [
  body('firstName')
    .trim()
    .notEmpty().withMessage('نام الزامی است')
    .isLength({ min: 2, max: 50 }).withMessage('نام باید بین ۲ تا ۵۰ کاراکتر باشد')
    .matches(/^[\u0600-\u06FFa-zA-Z\s'-]+$/).withMessage('نام فقط باید شامل حروف باشد'),

  body('lastName')
    .trim()
    .notEmpty().withMessage('نام خانوادگی الزامی است')
    .isLength({ min: 2, max: 50 }).withMessage('نام خانوادگی باید بین ۲ تا ۵۰ کاراکتر باشد')
    .matches(/^[\u0600-\u06FFa-zA-Z\s'-]+$/).withMessage('نام خانوادگی فقط باید شامل حروف باشد'),
];

module.exports=nameValidator