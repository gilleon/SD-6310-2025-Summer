import setupDatabase from "./dbSetup.js";

async function testConnection() {
    const db = setupDatabase();
    
    try {
        console.log("Testing basic connection...");
        const time = await db.one('SELECT NOW() as current_time');
        console.log("✅ Database connected:", time);
        
        console.log("Testing tasks table...");
        const taskCount = await db.one('SELECT COUNT(*) as count FROM tasks');
        console.log("✅ Tasks count:", taskCount);
        
        console.log("Testing users table...");
        const userCount = await db.one('SELECT COUNT(*) as count FROM users');
        console.log("✅ Users count:", userCount);
        
        console.log("Testing a simple tasks query...");
        const tasks = await db.manyOrNone('SELECT * FROM tasks LIMIT 1');
        console.log("✅ Sample task:", tasks);
        
    } catch (error) {
        console.error("❌ Error:", error.message);
        console.error("Error code:", error.code);
        console.error("Full error:", error);
    }
}

testConnection();
