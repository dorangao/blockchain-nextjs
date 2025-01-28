import { blockchain } from "./blockchain";

export default function handler(req, res) {
    if (req.method === "GET") {
        const { minerAddress } = req.query;
        if (!minerAddress) {
            return res.status(400).json({ message: "Miner address is required." });
        }

        blockchain.minePendingTransactions(minerAddress);
        return res.status(200).json({
            message: "Block mined successfully.",
            chain: blockchain.chain
        });
    }
    return res.status(405).json({ message: "Method not allowed." });
}