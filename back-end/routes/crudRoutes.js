const express = require("express");
const { postSingleWorker, fetchSingleWorker, updateSingleWorker, deleteSingleWorker } = require("../controllers/workerController");
const router = express.Router();

router.post('/', postSingleWorker);
router.get('/', fetchSingleWorker);
router.patch('/:id', updateSingleWorker);
router.delete('/:id', deleteSingleWorker);

module.exports = router;