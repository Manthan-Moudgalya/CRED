import { Router } from "express";
import { MongoClient } from "mongodb";

const url = "mongodb://127.0.0.1:27017";
const router = Router();

router.post("/getDefaultDetail", async (req, res) => {
  let { username } = req.body;

  const dbName = "user_" + username;

  try {
    const client = new MongoClient(url);

    await client.connect();
    console.log(`Connected successfully to MongoDB. Using database: ${dbName}`);

    const db = client.db(dbName);

    const collection = db.collection("default_cards");

    const data = await collection.findOne();

    if (!data || data.length === 0) {
      console.warn(`No data found in collection 'default_cards' for database '${dbName}'`);
      return res.status(404).send({ error: "No default card details found." });
    }

    console.log("Data retrieved:", data);
    res.status(200).send(data);

    await client.close();
  } catch (err) {
    console.error("Error retrieving data:", {
      message: err.message,
      stack: err.stack,
      name: err.name,
    });
    res.status(500).send({ error: "An error occurred while fetching default card details." });
  }
});

export default router;
