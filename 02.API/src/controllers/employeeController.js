import jwt from 'jsonwebtoken';
import HttpError from '../utils/httpError.js';
import * as Emp from '../models/employeeModel.js';

// #region GET methods
// GET - all employees - /api/employees
export async function listEmployees(req, res) {
  const employees = await Emp.getAllEmployees();
  res.json(employees);
}

// GET - single employee by id - /api/employees/:id
export async function getEmployee(req, res) {
  const { id } = req.params;
  const employee = await Emp.getEmployeeById(id);
  if (!employee) {
    throw new HttpError(404, 'Employee not found');
  }
  res.json(employee);
}

// #endregion

// #region PUT methods
export async function updateEmployee(req, res) {
  const { id } = req.params;
  const { name, email, contacts, profession, images } = req.body || {};
  const employee = { name, email, contacts, profession, images }; 
  employee.email = employee.email.toLowerCase();
  const results = await Emp.updateEmployee(id, employee);
  if (!results) {
    throw new HttpError(404, 'Employee not found');
  } else {
    res.status(200).json({ employee: results });
  }
}

// #endregion

// #region DELETE methods
export async function deleteEmployee(req, res) {
  const { id } = req.params;
  const results = await Emp.deleteEmployee(id);
  if (!results) {
    throw new HttpError(404, 'Employee not found');
  } else {
    res.status(200).json({ message: 'Employee deactivated successfully' });
  }
}
// #endregion
