const Product = require('../models/product')

exports.addProduct = async (req, res) => {
    try {
        const { name, price, category, inStock } = req.body

        await Product.create({
            name,
            price,
            category,
            inStock,
            createdBy: req.user.id
        })

        res.json({ status: true, message: 'Product added successfully !!' })
    } catch (error) {
        console.log('Error:', error)
        res.json({ status: false, message: 'Internal server error' })
    }
}

exports.getProducts = async(req,res)=>{
    try{
        const products = await Product.find({ createdBy: req.user.id })
        res.json({status:true, message:products})
    }catch(error){
        console.log('Error:',error)
        res.json({status:false,message:'Internal server error'})
    }
}

exports.updateProduct = async (req,res)=>{
    try{
        const id = req.params.id
        const { name,price,category, inStock } = req.body
        await Product.findByIdAndUpdate(id,{name,price,category, inStock},{new:true})
        res.json({status:true,message:'Product updated successfully'})
    }catch(error){
        console.log('Error:',error)
        res.json({status:false,message:'Internal server error !!'})
    }
}

exports.deleteProduct = async (req,res)=>{
    try{
        const id = req.params.id
        await Product.findByIdAndDelete(id)
        res.json({status:true,message:'Product deleted successfully !!'})
    }catch(error){
        console.log('Error:',error)
        res.json({status:false,message:'Internal server error'})
    }
}