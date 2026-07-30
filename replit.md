# File Metadata Microservice

A freeCodeCamp API project built with Node.js and Express. Users upload a file and the API returns its name, MIME type, and size in bytes.

## How to run

```
PORT=5000 node index.js
```

The workflow "Start application" is configured to do this automatically.

## API

**POST /api/fileanalyse**  
Form field: `upfile` (file)  
Response: `{ "name": "...", "type": "...", "size": <bytes> }`

## Stack

- Node.js / Express
- multer (in-memory file handling)
- dotenv

## User preferences

_None recorded yet._
