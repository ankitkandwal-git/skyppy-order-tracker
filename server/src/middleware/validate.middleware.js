
export const validate = (schema) =>{
    return(req,res,next)=>{
        try{
            schema.parse({
                body:req.body,
                params:req.params,
                query:req.params
            });
            next();
        }
        catch(err){
            return res.status(400).json({
                success:false,
                message:"Validation failed",
                err:err.err
            });
        }
    };
};