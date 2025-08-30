let express = require('express');
let app = express();

let port = 8000;

app.get('/', function(req, res) {
    res.sendFile(__dirname + '/client/index.html');
});

app.use('/client', express.static(__dirname + '/client'));

let server = app.listen(port, function() {
    console.log("Server started on port: " + port);
});
