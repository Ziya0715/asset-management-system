const { Employee, Branch } = require('../models');
const { Op } = require('sequelize');

exports.getAllEmployees = async (req, res) => {
  try {
    const { status, search } = req.query;
    const whereClause = {};
    
    if (status !== undefined && status !== '') {
      whereClause.isActive = status === 'active';
    }
    
    if (search) {
      whereClause[Op.or] = [
        { firstName: { [Op.iLike]: `%${search}%` } },
        { lastName: { [Op.iLike]: `%${search}%` } },
        { employeeId: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } }
      ];
    }
    
    const employees = await Employee.findAll({
      where: whereClause,
      include: [Branch],
      order: [['createdAt', 'DESC']]
    });
    
    res.render('employees/index', { employees, status, search });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error fetching employees');
  }
};

exports.getAddEmployee = async (req, res) => {
  try {
    const branches = await Branch.findAll();
    res.render('employees/add', { branches });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error loading add employee form');
  }
};

exports.addEmployee = async (req, res) => {
  try {
    const { employeeId, firstName, lastName, email, phone, department, designation, branchId, joinDate } = req.body;
    
    await Employee.create({
      employeeId,
      firstName,
      lastName,
      email,
      phone,
      department,
      designation,
      branchId,
      joinDate: joinDate ? new Date(joinDate) : new Date(),
      isActive: true
    });
    
    res.redirect('/employees');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error adding employee: ' + error.message);
  }
};

exports.getEditEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findByPk(id);
    const branches = await Branch.findAll();
    
    if (!employee) {
      return res.status(404).send('Employee not found');
    }
    
    res.render('employees/edit', { employee, branches });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error loading edit employee form');
  }
};

exports.editEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, email, phone, department, designation, branchId, isActive, joinDate } = req.body;
    
    const employee = await Employee.findByPk(id);
    if (!employee) {
      return res.status(404).send('Employee not found');
    }
    
    await employee.update({
      firstName,
      lastName,
      email,
      phone,
      department,
      designation,
      branchId,
      isActive: isActive === 'true',
      joinDate: joinDate ? new Date(joinDate) : employee.joinDate
    });
    
    res.redirect('/employees');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error updating employee: ' + error.message);
  }
};