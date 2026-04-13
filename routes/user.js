const express = require('express');
const {handleuserSignup,handleuserLogin, handleuserLogout} = require('../controllers/user');
const router = express.Router();

router.post('/', handleuserSignup );

router.post('/login',handleuserLogin);

router.get('/logout', handleuserLogout);

module.exports = router;