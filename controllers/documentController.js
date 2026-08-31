const Document = require('../models/Document');

exports.createDocument = async (req, res) => {
  try {
    const data = new Document(req.body);
    await data.save();
    res.status(201).json({ message: 'Document created successfully', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getAllDocuments = async (req, res) => {
  try {
    const data = await Document.find();
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.getDocumentById = async (req, res) => {
  try {
    const data = await Document.findById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    res.json(data);
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.updateDocument = async (req, res) => {
  try {
    const data = await Document.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Document updated', data });
  } catch (error) { res.status(500).json({ error: error.message }); }
};

exports.deleteDocument = async (req, res) => {
  try {
    await Document.findByIdAndDelete(req.params.id);
    res.json({ message: 'Document deleted' });
  } catch (error) { res.status(500).json({ error: error.message }); }
};
