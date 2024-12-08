require('dotenv').config();
const express = require('express')
const cors = require('cors')
const app = express()
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());



const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = `mongodb+srv://${process.env.MONGO_USER}:${process.env.MONGO_PASSWORD}@cluster0.ezhxw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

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
        // Connect the client to the server	(optional starting in v4.7)
        // await client.connect();
        const movieCollection = client.db('movieData').collection('movie');
        const favoriteCollection = client.db('fovData').collection('data');


        app.get('/movies', async (req, res) => {
            const cursor = movieCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        })

        app.get('/movie', async (req, res) => {
            const result = await movieCollection.find()
                .sort({ rating: -1 })
                .limit(6)
                .toArray();
            res.send(result);
        })

        app.get('/movies/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const result = await movieCollection.findOne(query);
            res.send(result);

        })

        app.put('/movies/:id', async (req, res) => {
            const id = req.params.id;
            const filter = { _id: new ObjectId(id) };
            const updateMovie = req.body;
            const option = { upsert: true };
            const movie = {
                $set: {
                    title: updateMovie.title,
                    poster: updateMovie.poster,
                    genres: updateMovie.genres,
                    duration: updateMovie.duration,
                    releaseYear: updateMovie.releaseYear,
                    rating: updateMovie.rating,
                    summary: updateMovie.summary
                }
            }
            const result = await movieCollection.updateOne(filter, movie,option);
            res.send(result);
        })

        app.post('/movies', async (req, res) => {
            const movie = req.body;
            const result = await movieCollection.insertOne(movie);
            res.send(result);
        })

        app.post('/favorites',async(req,res)=>{
            const data = req.body;
            const result = await favoriteCollection.insertOne(data);
            res.send(result);
        })

        app.get('/favorites/:email',async(req,res)=>{
            const email = req.params.email;
            const query = {email:email} ;
            const result= await favoriteCollection.find(query).toArray();
            res.send(result);
        })

        app.delete('/favorites/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const result = await favoriteCollection.deleteOne(query)
            res.send(result)
        })

        app.delete('/movies/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const result = await movieCollection.deleteOne(query)
            res.send(result)
        })
        // Send a ping to confirm a successful connection
        // await client.db("admin").command({ ping: 1 });
        // console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);


app.get('/', (req, res) => {
    res.send('Assignment 10 server side')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})