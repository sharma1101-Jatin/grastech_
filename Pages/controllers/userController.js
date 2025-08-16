import User from "../models/userSchema.js"

export const createUser = async(req , res) => {
    try{
        const{name , email , password} = req.body
        if(!name) return res.status(400).send({message : "Please provide Name!"})
            if(!email) return res.status(400).send({message : "Please provide Email!"})
                if(!password) return res.status(400).send({message : "Please provide Password!"})
    let newUser = await User.create({name ,email , password}) ;
    res.status(201).send({message : "User created sucessfully!" , newUser : newUser})
    } catch(err){
        console.log(err)
    }
}
