const { Branch, AssetCategory, Employee, Asset, AssetTransaction } = require('../models');

const seedDatabase = async () => {
  try {
    const branchCount = await Branch.count();
    if (branchCount > 0) {
      console.log('📊 Database already has data, skipping seed...');
      return;
    }

    console.log('🌱 Seeding database with sample data...');

    const branches = await Branch.bulkCreate([
      { name: 'Head Office', location: 'New York, USA' },
      { name: 'Branch A', location: 'Los Angeles, USA' },
      { name: 'Branch B', location: 'Chicago, USA' },
      { name: 'Branch C', location: 'Houston, USA' }
    ]);

    const categories = await AssetCategory.bulkCreate([
      { name: 'Laptop', description: 'Portable computers' },
      { name: 'Mobile Phone', description: 'Smartphones' },
      { name: 'Tool', description: 'Hardware tools' },
      { name: 'Network Equipment', description: 'Modems, routers' },
      { name: 'Desktop Computer', description: 'Desktop workstations' },
      { name: 'Printer', description: 'Printing devices' }
    ]);

    const employees = await Employee.bulkCreate([
      {
        employeeId: 'EMP001',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@company.com',
        phone: '+1-555-0101',
        department: 'IT',
        designation: 'Senior Developer',
        branchId: branches[0].id,
        isActive: true,
        joinDate: new Date('2023-01-15')
      },
      {
        employeeId: 'EMP002',
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@company.com',
        phone: '+1-555-0102',
        department: 'HR',
        designation: 'HR Manager',
        branchId: branches[0].id,
        isActive: true,
        joinDate: new Date('2023-02-01')
      },
      {
        employeeId: 'EMP003',
        firstName: 'Mike',
        lastName: 'Johnson',
        email: 'mike.johnson@company.com',
        phone: '+1-555-0103',
        department: 'Sales',
        designation: 'Sales Executive',
        branchId: branches[1].id,
        isActive: true,
        joinDate: new Date('2023-03-10')
      },
      {
        employeeId: 'EMP004',
        firstName: 'Sarah',
        lastName: 'Williams',
        email: 'sarah.williams@company.com',
        phone: '+1-555-0104',
        department: 'IT',
        designation: 'System Admin',
        branchId: branches[2].id,
        isActive: true,
        joinDate: new Date('2023-04-05')
      }
    ]);

    const assets = await Asset.bulkCreate([
      {
        assetId: 'AST001',
        serialNumber: 'SN-LAP-001',
        name: 'Dell XPS 15',
        make: 'Dell',
        model: 'XPS 15 9520',
        categoryId: categories[0].id,
        branchId: branches[0].id,
        purchaseDate: new Date('2023-05-15'),
        purchasePrice: 1499.99,
        currentValue: 1299.99,
        status: 'issued',
        isScrapped: false
      },
      {
        assetId: 'AST002',
        serialNumber: 'SN-LAP-002',
        name: 'MacBook Pro',
        make: 'Apple',
        model: 'MacBook Pro 16',
        categoryId: categories[0].id,
        branchId: branches[0].id,
        purchaseDate: new Date('2023-06-20'),
        purchasePrice: 2499.99,
        currentValue: 2199.99,
        status: 'available',
        isScrapped: false
      },
      {
        assetId: 'AST003',
        serialNumber: 'SN-PHONE-001',
        name: 'iPhone 14 Pro',
        make: 'Apple',
        model: 'iPhone 14 Pro',
        categoryId: categories[1].id,
        branchId: branches[1].id,
        purchaseDate: new Date('2023-07-10'),
        purchasePrice: 999.99,
        currentValue: 899.99,
        status: 'available',
        isScrapped: false
      },
      {
        assetId: 'AST004',
        serialNumber: 'SN-PHONE-002',
        name: 'Samsung Galaxy S23',
        make: 'Samsung',
        model: 'Galaxy S23 Ultra',
        categoryId: categories[1].id,
        branchId: branches[2].id,
        purchaseDate: new Date('2023-08-05'),
        purchasePrice: 1199.99,
        currentValue: 999.99,
        status: 'issued',
        isScrapped: false
      },
      {
        assetId: 'AST005',
        serialNumber: 'SN-TOOL-001',
        name: 'Drill Machine',
        make: 'Bosch',
        model: 'GSB 18V-55',
        categoryId: categories[2].id,
        branchId: branches[3].id,
        purchaseDate: new Date('2023-09-01'),
        purchasePrice: 299.99,
        currentValue: 249.99,
        status: 'available',
        isScrapped: false
      }
    ]);

    await AssetTransaction.bulkCreate([
      {
        assetId: assets[0].id,
        employeeId: employees[0].id,
        transactionType: 'issue',
        transactionDate: new Date('2023-05-16'),
        remarks: 'Issued for development'
      },
      {
        assetId: assets[3].id,
        employeeId: employees[2].id,
        transactionType: 'issue',
        transactionDate: new Date('2023-08-06'),
        remarks: 'Issued for sales team'
      }
    ]);

    console.log('✅ Database seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
};

module.exports = seedDatabase;