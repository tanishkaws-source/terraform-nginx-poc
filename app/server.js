const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h1>Terraform + Azure CI/CD POC Running</h1>
        <p>Server: vm-nginx-poc</p>
        <p>Web Server: Nginx</p>
        <p>Application: Node.js</p>
        <p>Deployment: GitHub Actions</p>
        <p>Status: Success</p>
    `);
});

app.listen(3000, () => {
    console.log('Application running on port 3000');
});