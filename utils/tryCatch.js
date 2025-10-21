const tryCatch = (controller) => async(req,res,next) => {
    try{
      await controller(req,res)
    } catch(error) {
      console.log('ERROR',error)
      return next(error)
    }
}
module.exports = tryCatch 