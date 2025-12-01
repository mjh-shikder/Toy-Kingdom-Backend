const express = require('express');
const cors = require('cors');
require('dotenv').config;
const port = 3000;

const app = express();
app.use(cors());
app.use(express.json())






const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = "mongodb+srv://assignment10:iCWnsjTayH4o35LD@cluster0.tsgn0pw.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
      await client.connect();

      const database = client.db('contributors');
      const contributorList = database.collection('contributors');
// post or save contributor to DB
      app.post('/contributors', async (req, res) => {
          const data = req.body;
          const date = new Date();
          data.createdAt = date;
          console.log(data);
          const result = await contributorList.insertOne(data);
          res.send(result)
      })

// Get contributors list from DB
      app.get('/contributors', async (req, res)=> {
          const result = await contributorList.find().toArray();
          res.send(result)
    }) 

      
      // 
      app.get('/seller/:id', async (req, res) => {
          const id = req.params
          console.log(id);

          const query = { _id: new ObjectId(id) }
          const result = await contributorList.findOne(query)
          res.send(result);
          
      })

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {

    // await client.close();
  }
}
run().catch(console.dir);
// 

app.get('/', (req, res) => {
    res.send('Hello, Developers')
})

app.listen(port, () => {
    console.log(`server is running on port${port}`);
    
})