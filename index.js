'use strict';

import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import path from 'node:path';
import planetsRoute from './routes/planets.js';
import OpenApiValidator from 'express-openapi-validator';

const app = express();
const port = 8080;

// enable CORS
app.use(cors());

// parse application/json body content
app.use(bodyParser.json());

// 3. (optionally) Serve the OpenAPI spec
const spec = path.join(import.meta.dirname, 'planets_api_server.json');
app.use('/spec', express.static(spec));

// 4. Install the OpenApiValidator onto your express app
app.use(
  OpenApiValidator.middleware({
    apiSpec: spec,
    validateRequests: true, // (default)
    validateResponses: true // false by default
  })
);

// 5. Define routes using routes defined with Express router
app.use('/planets', planetsRoute);

// 6. Create an Express error handler
app.use((err, req, res, next) => {
  // dump error to console for debug
  console.error(err);
  // format the error (if no status is specified, make it 500)
  res.status(err.status || 500).json({
    message: err.message,
    status: err.status || 500
  });
  next(err);
});

app.listen(port, () => {
  console.log(`Planets API app listening at http://localhost:${port}`);
});

console.log("Hello world");