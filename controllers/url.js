const { customAlphabet } = require('nanoid');
const URL = require('../models/url');

// Create a custom nanoid alphabet (numbers and lowercase letters, 8 chars long)
const nanoid = customAlphabet('1234567890abcdefghijklmnopqrstuvwxyz', 8);

async function handleGeneratenewshorturl(req, res) {
    const { url } = req.body;
    if (!url)
        return res.status(400).json({ error: 'URL is required' });
        
    const shortId = nanoid();
    await URL.create({
        shortId,
        originalUrl: url,
        visitHistory: [],
        createdBy: req.user._id,
    });
    
    // Fetch all URLs for the user to render the home page stats correctly
    const allUrls = await URL.find({ createdBy: req.user._id });
    return res.render("home", { 
        id: shortId,
        urls: allUrls,
        PORT: process.env.PORT || 8000
    });
}

async function handleGetAnalytics(req,res){
    const shortId= req.params.shortId;
   const result= await URL.findOne({shortId});
    return res.json({
        totalClicks: result.visitHistory.length,
        analytics: result.visitHistory,
    });
}

module.exports={
    handleGeneratenewshorturl,
    handleGetAnalytics
};