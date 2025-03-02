const mysql = require('mysql');

const conn = mysql.createConnection({
   host: 'localhost',
   user: 'root',
   password: '',
   database: 'project_final',
   connectTimeout: 10000 
});