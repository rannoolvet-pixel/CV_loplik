const express = require('express');
const fs = require('fs');
const path = require('path');


const app = express();
const PORT = 3000;

app.set('view engine', 'ejs')   ;
app.use(express.static(path.join(__dirname, 'public')));




app.get('/', (req, res) => {
    const filePath = path.join(__dirname, 'person.json'); 

    fs.readFile(filePath, 'utf8', (err, datafromfile) => {
        if (err) {
            console.error('Error reading file:', err);
            return res.status(500).send('Internal Server Error');
        }

        const jsonData = JSON.parse(datafromfile);
        res.render('index', { person: jsonData });

        // console.log(jsonData);
        // res.json(JSON.parse(datafromfile));       
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT} `);
});