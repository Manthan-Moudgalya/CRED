import express from 'express';
import cors from 'cors'; 
import bodyParser from 'body-parser';
import Authentication from './routes/AuthDB.mjs'
import DefaultCreditCard from './routes/CardDetails.mjs'
import getDefaultDetail from './routes/fetchCard.mjs'
// import CreditCard from './Schemas/defaultCardSchema.mjs';

const app = express();
const PORT = 7230;

// 1st body Parser so that it parses the body (body undefined error) 
app.use(bodyParser.json());
// 2nd for Cross-Origin Resource Sharing
app.use(cors());
// Router Set Up for Authentication
app.use(Authentication);
// Router Set Up for Default Card
app.use(DefaultCreditCard);
// Router for default cards
app.use(getDefaultDetail);


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});