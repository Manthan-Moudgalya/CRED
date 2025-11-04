import { Router } from 'express';
import { createClient } from 'redis';
import bcrypt from 'bcrypt';
// import 'dotenv/config';
import mongoose from 'mongoose'



const router = Router();
const saltRounds = 10;

// Create Redis client
const RedisClient = createClient({
    url: 'redis://127.0.0.1:6379',
});



// Connect to Redis asynchronously
(async () => {
    try {
        await RedisClient.connect();
        console.log('Connected to Redis...');
    } catch (err) {
        console.error('Failed to connect to Redis:', err);
    }
})();

mongoose.connect(`mongodb://127.0.0.1:27017`,)
.then(() => {
    console.log('Connected to MongoDB...');
})
.catch((err) => {
    console.error('Unable to connect to MongoDB', err);
});

mongoose.connection.close()
.then(() => {
    // console.log('Connection closed...');
})
.catch((err) => {
    console.error('Error closing the connection:', err);
});



// Sign-up route
router.post('/signUp', async (req, res) => {
    const { username, password , email} = req.body;

    const dbName = `user_${username}`; 

    mongoose.connect(`mongodb://127.0.0.1:27017/${dbName}`,{
        connectTimeoutMS: 300000,  
      })
    .then(() => {
        console.log('Connected to MongoDB...');
    })
    .catch((err) => {
        console.error('Unable to connect to MongoDB', err);
    });
    
    
    
    const userDbConnection = mongoose.createConnection(`mongodb://127.0.0.1:27017/${dbName}`)
    
    // Handling connection events
    userDbConnection.on('connected', () => {
        console.log('Connected to MongoDB...');
    });

    userDbConnection.on('error', (err) => {
        console.error('Unable to connect to MongoDB', err);
    });

    userDbConnection.on('disconnected', () => {
        console.log('Disconnected from MongoDB');
    });


    // Schema
    const userDataSchema = new mongoose.Schema({
        SchemaUserName: String,
        SchemaEmail: String ,
        SchemaPassword: String,
    });


    // Redis 
    try {
        const userExists = await RedisClient.exists(`user:${username}`);
        if (userExists) {
            console.log(`User: ${username} already exists`);
            return res.status(409).json({ error: 'Username already exists' });
        } 

        const hash = await bcrypt.hash(password, saltRounds);
        await RedisClient.hSet(`user:${username}`, 'password', hash);
        // Logging message
        console.log(`\nRedis > User: ${username} has been created`);
        
        const UserData = userDbConnection.model('UserData', userDataSchema);
        /* MongoDB */

        const initialData = new UserData({  SchemaUserName: username,
                                            SchemaEmail: email,
                                            SchemaPassword: hash
        });

        initialData.save()
        .then(() => {
            console.log(`\nMongo DB > user: ${username} DB and collection are created\n`);
            userDbConnection.close(); // Close the connection 
        })
        .catch((err) => console.error('Error saving data:', err));
        // mongoose.connection.close();
        
    } catch (err) {
        console.error("Error during sign-up:", err);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
    return res.status(201).json({ message: 'User registered successfully' });

});





// Login Route
router.post('/signIn', async (req, res) => {
    const { username, password } = req.body;
    // Redis Database integration
    try {
        const findUser = await RedisClient.hGetAll(`user:${username}`);

        if (!findUser || Object.keys(findUser).length === 0) {
            console.log("User not found");
            return res.status(404).json({ error: 'User not present' });
        }

        const isPasswordValid = await bcrypt.compare(password, findUser.password);

        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Incorrect Password' });
        }

        return res.status(200).json({ message: 'Login Successfully' });

    } catch (err) {
        console.error("Error during sign in:", err);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

export default router;