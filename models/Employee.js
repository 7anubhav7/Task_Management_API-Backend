const { v4: uuidv4 } = require("uuid");
const db = require("../config/database");

class Employee {
  static create(employeeData, callback) {
    const { name, role, email } = employeeData;
    const id = uuidv4();

    const sql = `INSERT INTO employees (id, name, role, email) VALUES (?, ?, ?, ?)`;

    db.run(sql, [id, name, role, email], function (err) {
      if (err) {
        callback(err);
      } else {
        callback(null, { id, name, role, email });
      }
    });
  }

  static findAll(callback) {
    const sql = `SELECT * FROM employees ORDER BY created_at DESC`;

    db.all(sql, [], (err, rows) => {
      if (err) {
        callback(err);
      } else {
        callback(null, rows);
      }
    });
  }

  static findById(id, callback) {
    const sql = `SELECT * FROM employees WHERE id = ?`;

    db.get(sql, [id], (err, row) => {
      if (err) {
        callback(err);
      } else {
        callback(null, row);
      }
    });
  }

  static findByEmail(email, callback) {
    const sql = `SELECT * FROM employees WHERE email = ?`;

    db.get(sql, [email], (err, row) => {
      if (err) {
        callback(err);
      } else {
        callback(null, row);
      }
    });
  }
}

module.exports = Employee;
