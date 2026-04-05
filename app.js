const express = require('express');
const bodyParser = require('body-parser');
var admin = require("firebase-admin");
const PORT = 4040;
const app = express();

const serviceAccount = require("./compass-e11f7-firebase-adminsdk-kip7o-52f2fc197b.json");

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});




app.use(bodyParser.urlencoded({ extended: false, limit: '5000kb' }));
app.use(bodyParser.json({ limit: '5000kb' }));
app.use(bodyParser.raw());
app.use(bodyParser.text());


app.get('/', function (req, res) {
    res.send("<h1>Welcome to the server.<h1>");

})




app.post('/send/to/multiple', function (req, res) {

    if (req.body.tokens) {
        const message = {
            data: req.body.data,
            notification: req.body.notification,
            android: req.body.android,
            webpush: req.body.webpush,
            apns: req.body.apns,
            fcmOptions: req.body.fcmOptions,
            tokens: req.body.tokens,
        };
        admin.messaging().sendEachForMulticast(message)
            .then((response) => {
                console.log('Successfully sent message:', JSON.stringify(response));
                return res.send(response)
            })
            .catch((error) => {
                console.error('Error sending message:', error);
                return res.end(error)
            });
    } else {
        return res.statusCode(401).send("Please provide device registration token")

    }

})

app.listen(PORT, () => console.info(`Server is running on port: ${PORT}`))

