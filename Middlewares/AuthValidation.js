const joi = require('joi');
// joi is used for data validation in Node.js applications.

const registerValidation = (req, res, next) => {
    const schema = joi.object({
        name: joi.string().min(3).max(30).required(),
        email: joi.string().email().required(),
        password: joi.string().min(6).max(100).required()
    })
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({ message:'bad request' ,error });
    }   
    next();
};
    

const loginValidation  = (req, res, next) => {
    const schema = joi.object({
        email: joi.string().email().required(),
        password: joi.string().min(6).max(100).required()
    })
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({ message:'bad request' ,error });
    }   
    next();
};
    module.exports = { registerValidation, loginValidation };