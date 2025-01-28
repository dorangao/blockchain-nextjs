import { blockchain, Transaction } from "./blockchain";

export default function handler(req, res) {
    if (req.method === "POST") {
        const { sender, receiver, amount } = req.body;
        if (!sender || !receiver || amount === undefined) {
            return res.status(400).json({ message: "Missing transaction data." });
        }

        // Create and add the transaction
        const tx = new Transaction(sender, receiver, amount);
        blockchain.createTransaction(tx);

        return res.status(200).json({ message: "Transaction added." });
    }
    return res.status(405).json({ message: "Method not allowed." });
}