const pet = require('../models/petschema')

exports.getAllpets=async(req,res)=>{
    try {
        const allpets=await pet.find()
        res.status(200).json(
        {message:"All pets data fetched",allpets})
    } catch (error) {
        res.status(500).json({message:"error"})
    }
}

exports.getApet=async(req,res)=>{
    try {
        const onepet=await pet.findOne({_id:req.params.id})
        res.status(200).json(
        {message:"pet data fetched",onepet})
    } catch (error) {
        res.status(500).json({message:"error",error})
    }
}

exports.deleteApet=async(req,res)=>{
    try {
        const deletedpet=await pet.findByIdAndDelete(req.params._id)
        res.status(200).json(
        {message:"pet data deleted",deletedpet})
    } catch (error) {
        res.status(500).json({message:"error",error})
    }
}

exports.addApet=async(req,res)=>{
    try {
        const addPet=await pet.create(req.body)
        res.status(200).json(
            {message:"pet data inserted",addPet}
        )
    } catch (error) {
        res.status(500).json(
            {message:"server error"+error}
        )
    }
}

exports.updatePet=async(req,res)=>{
    try {
        const updateAPet=await pet.findByIdAndUpdate(req.params,req.body,{new:true})
        res.status(200).json({message:"pet data updated",updateAPet})
    } catch (error) {
        res.status(500).json({message:"error",error})
    }
}







