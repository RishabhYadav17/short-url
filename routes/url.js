const express = require('express');
const { handleGeneratenewshorturl ,handleGetAnalytics} = require('../controllers/url');
const router = express.Router();

router.post('/', handleGeneratenewshorturl);

router.get('/analytics/:shortId', handleGetAnalytics);
module.exports = router;