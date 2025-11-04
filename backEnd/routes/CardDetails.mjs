import { Router } from "express";
import mongoose from 'mongoose'
import CreditCard from "../Schemas/defaultCardSchema.mjs";

const router = Router();

router.post('/defaultCard', async (req,res) => {
    
    const { userName, card_number, validMY } = req.body;
    const username = 'user_' + userName
    const db = mongoose.connection.useDb(username)

    try {
        // Dynamically create the model based on the user's specific database
        const creditCard = db.model('default_cards', CreditCard);
    
        // Create an instance of the model
        const card = new creditCard({
          credit_card_number: card_number,
          validMY: validMY,
        });
    
        // Save the card details to the database
        await card.save();
    
        console.log('Saved successfully!', card.credit_card_number + ' ' + card.validMY);
    
        // Send success response
        return res.status(200).json({ message: "User credit details saved successfully" });
      } catch (error) {
        console.error('Error saving credit card:', error);
        res.status(500).json({ message: "Error saving user credit details" });
      }

})

export default router;