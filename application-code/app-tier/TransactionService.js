const dbcreds = require('./DbConfig');
const mysql = require('mysql');

const pool = mysql.createPool({
    connectionLimit: 10,
    host: dbcreds.DB_HOST,
    user: dbcreds.DB_USER,
    password: dbcreds.DB_PWD,
    database: dbcreds.DB_DATABASE
});

function addTransaction(amount, desc){

    const query = "INSERT INTO transactions (amount, description) VALUES (?, ?)";

    pool.query(query, [amount, desc], function(err, result){

        if(err){
            console.error("Insert error:", err);
            return;
        }

        console.log("Transaction inserted successfully");
    });

    return 200;
}

function getAllTransactions(callback){

    const query = "SELECT * FROM transactions";

    pool.query(query, function(err, result){

        if(err){
            console.error("Fetch error:", err);
            return callback([]);
        }

        return callback(result);
    });
}

function findTransactionById(id, callback){

    const query = "SELECT * FROM transactions WHERE id = ?";

    pool.query(query, [id], function(err, result){

        if(err){
            console.error("Fetch error:", err);
            return callback([]);
        }

        return callback(result);
    });
}

function deleteAllTransactions(callback){

    const query = "DELETE FROM transactions";

    pool.query(query, function(err, result){

        if(err){
            console.error("Delete error:", err);
            return callback(null);
        }

        return callback(result);
    });
}

function deleteTransactionById(id, callback){

    const query = "DELETE FROM transactions WHERE id = ?";

    pool.query(query, [id], function(err, result){

        if(err){
            console.error("Delete error:", err);
            return callback(null);
        }

        return callback(result);
    });
}

module.exports = {
    addTransaction,
    getAllTransactions,
    deleteAllTransactions,
    findTransactionById,
    deleteTransactionById
};
