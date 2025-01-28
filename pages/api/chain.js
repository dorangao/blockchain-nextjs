import { blockchain } from "./blockchain";

export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json(blockchain.chain);
  }
  return res.status(405).json({ message: "Method not allowed." });
}