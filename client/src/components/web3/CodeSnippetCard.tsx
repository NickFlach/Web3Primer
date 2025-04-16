import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type CodeSnippetType = "connect" | "transaction" | "balance" | "contract";

interface CodeSnippets {
  [key: string]: { title: string; code: string };
}

export function CodeSnippetCard() {
  const [selectedSnippet, setSelectedSnippet] = useState<CodeSnippetType>("connect");

  const codeSnippets: CodeSnippets = {
    connect: {
      title: "Connect to Wallet",
      code: `// Connect to MetaMask or other Ethereum provider
async function connectWallet() {
  if (typeof window.ethereum !== 'undefined') {
    try {
      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      });
      const account = accounts[0];
      return account;
    } catch (error) {
      console.error("Error connecting to wallet", error);
    }
  } else {
    alert("Please install MetaMask or another Ethereum wallet");
  }
}`,
    },
    transaction: {
      title: "Send Transaction",
      code: `// Send ETH transaction using Web3.js
async function sendTransaction(toAddress, amount) {
  try {
    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts'
    });
    const fromAddress = accounts[0];
    
    // Convert ETH amount to Wei (1 ETH = 10^18 Wei)
    const amountWei = web3.utils.toWei(amount.toString(), 'ether');
    
    // Create transaction object
    const txObject = {
      from: fromAddress,
      to: toAddress,
      value: web3.utils.toHex(amountWei),
      gas: '21000'
    };
    
    // Send transaction
    const txHash = await window.ethereum.request({
      method: 'eth_sendTransaction',
      params: [txObject]
    });
    
    return txHash;
  } catch (error) {
    console.error("Error sending transaction", error);
  }
}`,
    },
    balance: {
      title: "Check Balance",
      code: `// Get account balance using Web3.js
async function getAccountBalance(address) {
  try {
    // Request the balance in Wei
    const balanceWei = await web3.eth.getBalance(address);
    
    // Convert Wei to ETH
    const balanceEth = web3.utils.fromWei(balanceWei, 'ether');
    
    return {
      wei: balanceWei,
      eth: balanceEth
    };
  } catch (error) {
    console.error("Error getting balance", error);
  }
}`,
    },
    contract: {
      title: "Interact with Smart Contract",
      code: `// Interact with a smart contract using Web3.js
async function interactWithContract() {
  // Contract ABI (Application Binary Interface)
  const contractABI = [
    {
      "inputs": [],
      "name": "getValue",
      "outputs": [{ "type": "uint256" }],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [{ "type": "uint256" }],
      "name": "setValue",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    }
  ];
  
  // Contract address
  const contractAddress = "0x123...abc";
  
  // Create contract instance
  const contract = new web3.eth.Contract(contractABI, contractAddress);
  
  // Read from contract (call)
  const value = await contract.methods.getValue().call();
  console.log("Current value:", value);
  
  // Write to contract (send transaction)
  const accounts = await web3.eth.getAccounts();
  await contract.methods.setValue(42).send({
    from: accounts[0]
  });
}`,
    },
  };

  const handleSnippetChange = (value: string) => {
    setSelectedSnippet(value as CodeSnippetType);
  };

  // Function to add highlighting classes to code
  const formatCode = (code: string): string => {
    return code
      .replace(/\/\/.+/g, '<span class="code-comment">$&</span>')
      .replace(/\b(const|let|var|if|else|async|await|try|catch|function|return|new|typeof)\b/g, '<span class="code-keyword">$&</span>')
      .replace(/\b(0|[1-9][0-9]*)\b/g, '<span class="code-keyword">$&</span>')
      .replace(/'([^']*)'/g, '<span class="code-string">\'$1\'</span>')
      .replace(/"([^"]*)"/g, '<span class="code-string">"$1"</span>')
      .replace(/\b([a-zA-Z_$][a-zA-Z0-9_$]*)\(/g, '<span class="code-function">$1</span>(');
  };

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
          <i className="fa-solid fa-code text-primary mr-2"></i>
          Code Examples
        </h3>
        
        <div className="mb-3">
          <Select value={selectedSnippet} onValueChange={handleSnippetChange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select code snippet" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="connect">Connect to Wallet</SelectItem>
              <SelectItem value="transaction">Send Transaction</SelectItem>
              <SelectItem value="balance">Check Balance</SelectItem>
              <SelectItem value="contract">Interact with Smart Contract</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="code-block bg-gray-800 rounded-md p-4 text-sm font-mono text-gray-100 overflow-auto">
          <pre dangerouslySetInnerHTML={{ __html: formatCode(codeSnippets[selectedSnippet].code) }} />
        </div>
      </CardContent>
    </Card>
  );
}
