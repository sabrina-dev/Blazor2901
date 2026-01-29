const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// POST /api/tickets/quote
app.post('/api/tickets/quote', (req, res) => {
  const { adults, children, families } = req.body;
  
  const errors = [];
  
  // Validate inputs
  if (typeof adults !== 'number' || adults < 0 || adults > 4) {
    errors.push('Adults must be between 0 and 4');
  }
  
  if (typeof children !== 'number' || children < 0 || children > 5) {
    errors.push('Children must be between 0 and 5');
  }
  
  if (typeof families !== 'number' || families < 0) {
    errors.push('Families must be 0 or greater');
  }
  
  // Check if children require at least 1 adult
  if (children > 0 && adults < 1) {
    errors.push('At least 1 adult ticket is required when booking children tickets');
  }
  
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  
  // Calculate totals
  const adultTotal = adults * 10;
  const childTotal = children * 5;
  const familyTotal = families * 30;
  const total = adultTotal + childTotal + familyTotal;
  
  res.json({
    adultTotal,
    childTotal,
    familyTotal,
    total,
    errors: []
  });
});

app.listen(PORT, () => {
  console.log(`Ticket booking API running on http://localhost:${PORT}`);
});
