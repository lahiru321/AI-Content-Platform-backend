const os = require('os');
const ExampleModel = require('../models/exampleModel');

exports.getHello = async (req, res, next) => {
  try {
    // Example of using a model to fetch data (sync here for demo)
    const info = ExampleModel.getInfo();
    res.json({ message: 'Hello from AI Content Platform Backend', host: os.hostname(), info });
  } catch (err) {
    next(err);
  }
};

exports.postEcho = (req, res) => {
  res.json({ received: req.body });
};
