const express = require('express');
const axios = require('axios');
const router = express.Router();

router.post('/run', async (req, res) => {
    const { code, language_id } = req.body;

    const languageMap = { 'java': 'java', 'python': 'python', 'cpp': 'c++' };
    const targetLanguage = languageMap[language_id] || language_id;
  
    try {
        const response = await axios.post('https://emkc.org/api/v2/piston/execute', {
            language: targetLanguage,
            version: "*",
            files: [{ content: code }]
        });

 
        if (response.data && response.data.run) {
            res.json(response.data.run); 
        } else {
            res.status(400).json({ error: "Compiler returned no result" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;