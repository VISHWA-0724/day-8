// app.js
const { MongoClient } = require("mongodb");

// Replace with your MongoDB connection string
const url = "mongodb://localhost:27017"; // local MongoDB
const client = new MongoClient(url);

// Database and collection names
const dbName = "schoolDB";
const collectionName = "students";

async function main() {
  try {
    // Connect to MongoDB
    await client.connect();
    console.log("✅ Connected to MongoDB");

    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    // 1. Insert a document
    const student = { name: "Vishwa", rollNo: 101, department: "CSE", marks: 85 };
    const insertResult = await collection.insertOne(student);
    console.log("📥 Inserted:", insertResult.insertedId);

    // 2. Read documents
    const students = await collection.find({}).toArray();
    console.log("📖 All Students:", students);

    // 3. Update a document
    await collection.updateOne(
      { rollNo: 101 },
      { $set: { marks: 90 } }
    );
    console.log("✏️ Updated vishwa’s marks to 90");

    

  } catch (err) {
    console.error("❌ Error:", err);
  } finally {
    await client.close();
    console.log("🔒 Connection closed");
  }
}

main();
