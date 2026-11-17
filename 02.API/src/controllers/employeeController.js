import jwt from 'jsonwebtoken';
import HttpError from '../utils/httpError.js';
import * as Emp from '../models/employeeModel.js';

// #region GET methods
// GET - all employees - /api/employees
export async function listEmployees(req, res) {
  const employees = await Emp.getAllEmployees();
  res.json(employees);
}
// #endregion