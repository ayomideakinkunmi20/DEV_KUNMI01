const userModel = require("../model/userModel");
//Get all the user
const getAllUsers = async(req , res)=>{
    try{
        const getAllUser = await userModel.find();
        return res.status(200)
        .json({message:"user fetched succssfuly", data: getAllUser})

    }catch(error){
        return res.status(500)
        .json({message:"Error fetching users", error: error.message})
    }
};

//Getting single user
const getOneUser = async(req , res)=>{
    try{
        const getOneUser = await userModel.findById(req.params.id);
       return res.status(200)
        .json({message: "User fetched successfully", data: getOneUser})

    }catch(error){
        return res.status(500)
        .json({message: "Error fetching user",error:error.message});
    }
};

//Creating NEW user

const newUser = async(req , res)=>{
    try{
        const{username,password,email,phoneNumber} =  req.body;
        const newUser = await userModel.create({
           username:username,
           password:password,
           email:email,
           phoneNumber:phoneNumber, 
        });
       return res.status(201)
       .json({message: "user created successfully", data: newUser})

    }catch(error){
       return res.status(500)
       .json({message: "Error creating user",error:error.message})
    }
}

//Updating using
const updateUser = async(req, res) =>{
    try{
        const {phoneNumber,username} = req.body;
        const updateUser = await userModel.findByIdAndUpdate(
            req.params.id,
            {phoneNumber,username},
            {new:true}
        );
        return res.status(200)
        .json({message:"user updated successfully", data: updateUser});

    }catch(error){
        return res.status(500)
        .json({message:"Error updating user", error:error.message})
    }
}

//Deleting user

const deleteUser = async(req , res) =>{
    try{
        const delete_user = await userModel.findByIdAndDelete(req.params.id)
        return res.status(200)
        .json({message: "User deleted successfully", data: delete_user})
    }catch(error){
        return res.status(500)
        .json({message:"Error deleting user", error:error.message})
    }
}

module.exports = {
    getAllUsers,
    getOneUser, 
    newUser,
    updateUser,
    deleteUser,
}