var express = require('express');
var cors = require('cors');
var busboy = require('busboy');
require('dotenv').config();

var app = express();

app.use(cors());
app.use('/public', express.static(process.cwd() + '/public'));

app.get('/', function (req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

app.post('/api/fileanalyse', function (req, res) {
  var bb;
  try {
    bb = busboy({ headers: req.headers });
  } catch (e) {
    return res.json({ error: 'Invalid request' });
  }

  var responded = false;

  bb.on('file', function (fieldname, fileStream, info) {
    var filename = info.filename || '';
    var mimeType = info.mimeType || 'application/octet-stream';
    var size = 0;

    fileStream.on('data', function (chunk) {
      size += chunk.length;
    });

    fileStream.on('close', function () {
      if (!responded) {
        responded = true;
        res.json({ name: filename, type: mimeType, size: size });
      }
    });
  });

  bb.on('finish', function () {
    if (!responded) {
      responded = true;
      res.json({ error: 'No file uploaded' });
    }
  });

  bb.on('error', function (err) {
    if (!responded) {
      responded = true;
      res.json({ error: 'Upload error' });
    }
  });

  req.pipe(bb);
});

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log('Your app is listening on port ' + port);
});
