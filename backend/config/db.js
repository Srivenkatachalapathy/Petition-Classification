// const mysql = require('mysql');
const mysql = require('mysql2/promise');
// const conn = mysql.createConnection({
//    host: 'localhost',
//    user: 'root',
//    password: '',
//    database: 'petition_management',
//    connectTimeout: 10000 
// });

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'petition_management',
   //  waitForConnections: true,
   //  connectionLimit: 10,  // Max connections in the pool
   //  queueLimit: 0         // No limit on queued requests
});

// conn.connect((err) => {
//    if (err) {
//        console.error('Error connecting to the database:', err);
//       throw new Error('Error connecting to the database');
//    }
//    console.log('Connected to the database!!!!!');
// });

(async () => {
   try {
       const conn = await pool.getConnection();
       console.log("✅ Connection established successfully!");
       conn.release(); // Release the connection back to the pool
   } catch (error) {
       console.error("❌ Database connection failed:", error);
   }
})();


module.exports= pool;
// module.exports= conn;