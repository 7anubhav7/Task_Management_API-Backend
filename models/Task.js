const { v4: uuidv4 } = require("uuid");
const db = require("../config/database");

class Task {
  static create(taskData, callback) {
    const { title, description, status = "Pending", employeeId } = taskData;
    const id = uuidv4();

    const sql = `INSERT INTO tasks (id, title, description, status, employee_id) VALUES (?, ?, ?, ?, ?)`;

    db.run(sql, [id, title, description, status, employeeId], function (err) {
      if (err) {
        callback(err);
      } else {
        callback(null, {
          id,
          title,
          description,
          status,
          employeeId,
          createdAt: new Date().toISOString(),
        });
      }
    });
  }

  static findAll(filters = {}, callback) {
    let sql = `SELECT t.*, e.name as employee_name, e.role as employee_role 
               FROM tasks t 
               LEFT JOIN employees e ON t.employee_id = e.id 
               WHERE 1=1`;
    const params = [];

    if (filters.status) {
      sql += ` AND t.status = ?`;
      params.push(filters.status);
    }

    if (filters.employeeId) {
      sql += ` AND t.employee_id = ?`;
      params.push(filters.employeeId);
    }

    sql += ` ORDER BY t.created_at DESC`;

    db.all(sql, params, (err, rows) => {
      if (err) {
        callback(err);
      } else {
        callback(null, rows);
      }
    });
  }

  static findById(id, callback) {
    const sql = `SELECT t.*, e.name as employee_name, e.role as employee_role 
                 FROM tasks t 
                 LEFT JOIN employees e ON t.employee_id = e.id 
                 WHERE t.id = ?`;

    db.get(sql, [id], (err, row) => {
      if (err) {
        callback(err);
      } else {
        callback(null, row);
      }
    });
  }

  static update(id, taskData, callback) {
    const { title, description, status, employeeId } = taskData;
    const updatedAt = new Date().toISOString();

    const sql = `UPDATE tasks 
                 SET title = ?, description = ?, status = ?, employee_id = ?, updated_at = ?
                 WHERE id = ?`;

    db.run(
      sql,
      [title, description, status, employeeId, updatedAt, id],
      function (err) {
        if (err) {
          callback(err);
        } else {
          if (this.changes === 0) {
            callback(new Error("Task not found"));
          } else {
            callback(null, {
              id,
              title,
              description,
              status,
              employeeId,
              updatedAt,
            });
          }
        }
      }
    );
  }

  static delete(id, callback) {
    const sql = `DELETE FROM tasks WHERE id = ?`;

    db.run(sql, [id], function (err) {
      if (err) {
        callback(err);
      } else {
        if (this.changes === 0) {
          callback(new Error("Task not found"));
        } else {
          callback(null, { message: "Task deleted successfully" });
        }
      }
    });
  }
}

module.exports = Task;
