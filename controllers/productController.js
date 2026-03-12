const Product = require("../models/product");

exports.addProduct = async (req,res)=>{
try{

const product = await Product.create(req.body);

res.status(201).json(product);

}catch(err){
res.status(500).json({message:"Server Error"});
}
};

exports.getProducts = async (req,res)=>{
try{

const products = await Product.find();

res.status(200).json(products);

}catch(err){
res.status(500).json({message:"Server Error"});
}
};

exports.getProductById = async (req,res)=>{
try{

const product = await Product.findById(req.params.id);

if(!product){
return res.status(404).json({message:"Product not found"});
}

res.status(200).json(product);

}catch(err){
res.status(500).json({message:"Server Error"});
}
};

exports.updateProduct = async (req,res)=>{
try{

const product = await Product.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

res.status(200).json(product);

}catch(err){
res.status(500).json({message:"Server Error"});
}
};

exports.deleteProduct = async (req,res)=>{
try{

await Product.findByIdAndDelete(req.params.id);

res.status(200).json({message:"Product deleted"});

}catch(err){
res.status(500).json({message:"Server Error"});
}
};