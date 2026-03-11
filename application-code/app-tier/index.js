const transactionService = require('./TransactionService');
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 4000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors());

/* ===============================
   HEALTH CHECK
================================ */
app.get('/health', (req, res) => {
    res.json("This is the health check");
});


/* ===============================
   ADD TRANSACTION
================================ */
app.post('/transaction', (req, res) => {
    try {
        console.log("Request body:", req.body);

        const success = transactionService.addTransaction(
            req.body.amount,
            req.body.desc
        );

        if (success == 200) {
            res.status(200).json({
                message: "added transaction successfully"
            });
        }

    } catch (err) {
        res.status(500).json({
            message: "something went wrong",
            error: err.message
        });
    }
});


/* ===============================
   GET ALL TRANSACTIONS
================================ */
app.get('/transaction', (req, res) => {

    transactionService.getAllTransactions(function (results) {

        if (!results || results.length === 0) {
            return res.status(200).json({ result: [] });
        }

        const transactionList = results.map(row => ({
            id: row.id,
            amount: row.amount,
            description: row.description
        }));

        console.log("Transactions fetched:", transactionList);

        res.status(200).json({
            result: transactionList
        });

    });

});


/* ===============================
   DELETE ALL TRANSACTIONS
================================ */
app.delete('/transaction', (req, res) => {

    transactionService.deleteAllTransactions(function (result) {

        res.status(200).json({
            message: "delete function execution finished."
        });

    });

});


/* ===============================
   DELETE ONE TRANSACTION
================================ */
app.delete('/transaction/id', (req, res) => {

    try {

        transactionService.deleteTransactionById(
            req.body.id,
            function (result) {

                res.status(200).json({
                    message: `transaction with id ${req.body.id} deleted`
                });

            }
        );

    } catch (err) {

        res.status(500).json({
            message: "error deleting transaction",
            error: err.message
        });

    }

});


/* ===============================
   GET SINGLE TRANSACTION
================================ */
app.get('/transaction/id', (req, res) => {

    try {

        transactionService.findTransactionById(
            req.body.id,
            function (result) {

                if (!result || result.length === 0) {
                    return res.status(404).json({
                        message: "transaction not found"
                    });
                }

                const row = result[0];

                res.status(200).json({
                    id: row.id,
                    amount: row.amount,
                    description: row.description
                });

            }
        );

    } catch (err) {

        res.status(500).json({
            message: "error retrieving transaction",
            error: err.message
        });

    }

});


/* ===============================
   SERVER START
================================ */
app.listen(port, () => {
    console.log(`AB3 backend app listening at http://localhost:${port}`);
});
