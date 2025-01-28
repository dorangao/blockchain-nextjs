import { useState, useEffect } from "react";
import axios from "axios";

interface ITransaction {
  sender: string;
  receiver: string;
  amount: number;
}

interface IBlock {
  index: number;
  timestamp: number;
  transactions: any[];
  previousHash: string;
  hash: string;
  nonce: number;
}

export default function Home() {
  const [chain, setChain] = useState<IBlock[]>([]);
  const [sender, setSender] = useState("");
  const [receiver, setReceiver] = useState("");
  const [amount, setAmount] = useState(0);
  const [minerAddress, setMinerAddress] = useState("");

  // Fetch the chain on component mount
  useEffect(() => {
    fetchChain();
  }, []);

  const fetchChain = async () => {
    try {
      const res = await axios.get("/api/chain");
      setChain(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addTransaction = async () => {
    try {
      await axios.post("/api/transaction", {
        sender,
        receiver,
        amount
      });
      alert("Transaction added to pending transactions.");
    } catch (err) {
      console.error(err);
    }
  };

  const mineBlock = async () => {
    try {
      if (!minerAddress) {
        alert("Please enter a miner address.");
        return;
      }
      const res = await axios.get("/api/mine", {
        params: { minerAddress }
      });
      alert(res.data.message);
      setChain(res.data.chain);
    } catch (err) {
      console.error(err);
    }
  };

  return (
      <div style={{ padding: "1rem" }}>
        <h1>Simple Blockchain Explorer</h1>

        <section>
          <h2>Add a Transaction</h2>
          <div>
            <label>Sender:</label>
            <input
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                style={{ marginLeft: "0.5rem", marginRight: "1rem" }}
            />
          </div>
          <div>
            <label>Receiver:</label>
            <input
                type="text"
                value={receiver}
                onChange={(e) => setReceiver(e.target.value)}
                style={{ marginLeft: "0.5rem", marginRight: "1rem" }}
            />
          </div>
          <div>
            <label>Amount:</label>
            <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                style={{ marginLeft: "0.5rem", marginRight: "1rem" }}
            />
          </div>
          <button onClick={addTransaction}>Add Transaction</button>
        </section>

        <section style={{ marginTop: "2rem" }}>
          <h2>Mine Pending Transactions</h2>
          <div>
            <label>Miner Address:</label>
            <input
                type="text"
                value={minerAddress}
                onChange={(e) => setMinerAddress(e.target.value)}
                style={{ marginLeft: "0.5rem", marginRight: "1rem" }}
            />
            <button onClick={mineBlock}>Mine Block</button>
          </div>
        </section>

        <section style={{ marginTop: "2rem" }}>
          <h2>Current Blockchain</h2>
          {chain.map((block) => (
              <div
                  key={block.index}
                  style={{
                    border: "1px solid #ccc",
                    padding: "1rem",
                    margin: "1rem 0"
                  }}
              >
                <h3>Block #{block.index}</h3>
                <p>
                  <strong>Hash:</strong> {block.hash}
                </p>
                <p>
                  <strong>Previous Hash:</strong> {block.previousHash}
                </p>
                <p>
                  <strong>Transactions:</strong>
                </p>
                <pre>{JSON.stringify(block.transactions, null, 2)}</pre>
              </div>
          ))}
        </section>
      </div>
  );
}