import db from '../db/db.js';

const COLUMNS = 'employeeid, name, email, contacts, profession, images';

export async function getAllEmployees() {
    const stmtSQL = `
    SELECT * FROM employees emp
    LEFT OUTER JOIN employees_qualifications q ON emp.employeesid = q.employeesid
    LEFT OUTER JOIN treatment t on t.treatmentid = q.treatmentid ORDER BY emp.employeesid`;

    const result = await db.query(stmtSQL);
    return result.rows;
}
