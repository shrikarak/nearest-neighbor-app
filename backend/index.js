const express = require('express');
const cors = require('cors');
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');
const { pool, initDB } = require('./db');
const { getNearestNeighbors } = require('./knn');

const app = express();
const upload = multer({ dest: 'uploads/' });

app.use(cors());
app.use(express.json());

// Upload CSV endpoint
app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).send('No file uploaded.');
  }

  const results = [];
  let features = [];

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on('headers', (headers) => {
      features = headers;
    })
    .on('data', (data) => results.push(data))
    .on('end', async () => {
      // Clean up uploaded file
      fs.unlinkSync(req.file.path);
      
      try {
        const client = await pool.connect();
        try {
          await client.query('BEGIN');
          
          // Clear existing data
          await client.query('TRUNCATE TABLE training_data');
          await client.query('DELETE FROM metadata WHERE key = $1', ['features']);
          
          // Save features metadata
          await client.query(
            'INSERT INTO metadata (key, value) VALUES ($1, $2)',
            ['features', JSON.stringify(features)]
          );
          
          // Insert all data points
          for (const row of results) {
            await client.query(
              'INSERT INTO training_data (features) VALUES ($1)',
              [row]
            );
          }
          
          await client.query('COMMIT');
          res.json({ message: 'Dataset uploaded and processed successfully.', features });
        } catch (e) {
          await client.query('ROLLBACK');
          throw e;
        } finally {
          client.release();
        }
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error while saving dataset.' });
      }
    });
});

// Get features endpoint
app.get('/api/features', async (req, res) => {
  try {
    const result = await pool.query('SELECT value FROM metadata WHERE key = $1', ['features']);
    if (result.rows.length > 0) {
      res.json({ features: result.rows[0].value });
    } else {
      res.json({ features: [] });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to retrieve features.' });
  }
});

// Predict endpoint
app.post('/api/predict', async (req, res) => {
  const { point, k } = req.body;
  
  if (!point || !k || k <= 0) {
    return res.status(400).json({ error: 'Invalid input. Please provide point and k > 0.' });
  }

  try {
    // Get features
    const metaResult = await pool.query('SELECT value FROM metadata WHERE key = $1', ['features']);
    if (metaResult.rows.length === 0) {
      return res.status(400).json({ error: 'No dataset uploaded yet.' });
    }
    const features = metaResult.rows[0].value;

    // Get all training data
    const dataResult = await pool.query('SELECT features FROM training_data');
    const dataPoints = dataResult.rows;

    const nearestNeighbors = getNearestNeighbors(dataPoints, point, features, k);
    
    res.json({ neighbors: nearestNeighbors });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to process prediction.' });
  }
});

const PORT = process.env.PORT || 3000;

initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch(err => {
  console.error('Failed to initialize database', err);
});
