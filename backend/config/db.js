const mysql = require('mysql');

const conn = mysql.createConnection({
   host: 'localhost',
   user: 'root',
   password: '',
   database: 'petition_management',
   connectTimeout: 10000 
});

conn.connect((err) => {
   if (err) {
       console.error('Error connecting to the database:', err);
      throw new Error('Error connecting to the database');
   }
   console.log('Connected to the database!!!!!');
});



module.exports= conn;