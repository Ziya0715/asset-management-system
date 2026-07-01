const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const { sequelize } = require('./models');
const seedDatabase = require('./seeders/seed');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Import routes
const employeeRoutes = require('./routes/employeeRoutes');
const assetRoutes = require('./routes/assetRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const stockRoutes = require('./routes/stockRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const reportRoutes = require('./routes/reportRoutes');

// Use routes
app.use('/employees', employeeRoutes);
app.use('/assets', assetRoutes);
app.use('/categories', categoryRoutes);
app.use('/stock', stockRoutes);
app.use('/transactions', transactionRoutes);
app.use('/reports', reportRoutes);

app.get('/', (req, res) => {
    res.redirect('/stock');
});

const startServer = async () => {
    try {
        console.log('🔄 Connecting to PostgreSQL...');
        await sequelize.authenticate();
        console.log('✅ PostgreSQL connected!');
        
        await sequelize.sync({ force: true });
        console.log('✅ Tables created!');
        
        await seedDatabase();
        
        app.listen(PORT, () => {
            console.log(`🚀 Server running at http://localhost:${PORT}`);
            console.log('\n📋 Available:');
            console.log(`  👥 Employees: http://localhost:${PORT}/employees`);
            console.log(`  💻 Assets: http://localhost:${PORT}/assets`);
            console.log(`  📂 Categories: http://localhost:${PORT}/categories`);
            console.log(`  📊 Stock: http://localhost:${PORT}/stock`);
            console.log(`  📤 Issue: http://localhost:${PORT}/transactions/issue`);
            console.log(`  📥 Return: http://localhost:${PORT}/transactions/return`);
            console.log(`  🗑️ Scrap: http://localhost:${PORT}/transactions/scrap`);
            console.log(`  📜 History: http://localhost:${PORT}/reports/history`);
        });
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
};

startServer();