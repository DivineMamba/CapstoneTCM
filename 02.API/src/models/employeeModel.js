import db from '../db/db.js';

const COLUMNS = 'employees_id, name, email, contacts, profession, images, status';

export async function getAllEmployees() {
    const stmtSQL = `
    SELECT * FROM employees emp
    LEFT OUTER JOIN employees_qualifications q ON emp.employees_id = q.employees_id
    LEFT OUTER JOIN treatment t on t.treatment_id = q.treatment_id ORDER BY emp.employees_id`;

    const result = await db.query(stmtSQL);
    return result.rows;
}

export async function getEmployeeById(id) {
    const stmtSQL = `SELECT ${COLUMNS} FROM employees emp WHERE emp.employees_id = $1`;
    const result = await db.query(stmtSQL, [id]);
    return result.rows[0];
}

export async function updateEmployee(id, employee) {
    const stmtSQL = `UPDATE employees SET name = $1, email = $2, contacts = $3, profession = $4, images = $5
                     WHERE employees_id = $6
                     RETURNING ${COLUMNS}`;
    const result = await db.query(stmtSQL, [employee.name, employee.email, employee.contacts, employee.profession, employee.images, id]);
    return result.rows[0];
}

export async function deleteEmployee(id) {
    const stmtSQL = `UPDATE employees SET status = $2 
                     WHERE employees_id = $1 and status <> 'inactive'
                     RETURNING ${COLUMNS}`;
    const result = await db.query(stmtSQL, [id, 'inactive']);
    return result.rows[0];
}