const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('<h1>Fanclub Site Test - Working!</h1><p>Package.json found successfully!</p>');
});

app.get('/test', (req, res) => {
    res.json({ 
        message: 'API working!', 
        timestamp: new Date().toISOString() 
    });
});

module.exports = app;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}