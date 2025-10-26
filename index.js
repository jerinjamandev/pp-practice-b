const express = require('express')
const app = express()
var cors = require('cors')
const port = 3000
app.use(cors())
app.use(express.json())
const SSLCommerzPayment = require('sslcommerz-lts');



const store_id = 'react68fb8b8f6de85';
const store_passwd = 'react68fb8b8f6de85@ssl';
const is_live = false;





const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://ppdb:uHEi4iXsSgyOlHcG@cluster0.krwvujo.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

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
    await client.connect();

    const DB=client.db('ppdb')
    const foodcollections=DB.collection('foodcollection')
    const paymentcollection=DB.collection('paymentcollection')

    app.get('/foodmenu',async (req,res) => {
    
        const find=await foodcollections.find().toArray()
        res.send(find)
    })

   
    app.post('/my-payment',async(req,res)=>{

      const body=req.body

        try {
        const data = {
        total_amount: body.price,
        currency: 'BDT',
        tran_id: `REF${new Date().toString()}`, // use unique tran_id for each api call
        success_url: 'http://localhost:3000/success',
        fail_url: 'http://localhost:3000/fail',
        cancel_url: 'http://localhost:3000/cancel',
        ipn_url: 'http://localhost:3000/ipn',
        shipping_method: 'Courier',
        product_name:`${body.title}`,
        product_category: 'Electronic',
        product_profile: 'general',
        cus_name: 'Customer Name',
        cus_email: 'customer@example.com',
        cus_add1: 'Dhaka',
        cus_add2: 'Dhaka',
        cus_city: 'Dhaka',
        cus_state: 'Dhaka',
        cus_postcode: '1000',
        cus_country: 'Bangladesh',
        cus_phone: '01711111111',
        cus_fax: '01711111111',
        ship_name: 'Customer Name',
        ship_add1: 'Dhaka',
        ship_add2: 'Dhaka',
        ship_city: 'Dhaka',
        ship_state: 'Dhaka',
        ship_postcode: 1000,
        ship_country: 'Bangladesh',
      };

      const payment={
        totalprice:data. total_amount,
        productname:data.product_name,
        paymentstutus:'pending',
        tranid:data.tran_id,
        creatAt:new Date()
      }
      await paymentcollection.insertOne(payment)
      const sslcz = new SSLCommerzPayment(store_id, store_passwd, is_live)
      const apiResponse = await sslcz.init(data);

      // Instead of sending JSON, just send the Gateway URL to the frontend
      res.json({ url: apiResponse.GatewayPageURL });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Payment initialization failed' });
  }
      
    })
  


    



    


    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
   
  }
}
run().catch(console.dir);



app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
