import mongoose from "mongoose";

const creditCardSchema = new mongoose.Schema({
  credit_card_number: { type: String, required: true },
  validMY: { type: String, required: true },
}, { versionKey: false }); 

export default creditCardSchema; 
