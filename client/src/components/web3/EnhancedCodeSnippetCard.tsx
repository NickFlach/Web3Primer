import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type CodeSnippetType = "connect" | "transaction" | "balance" | "contract";

interface CodeSnippet {
  title: string;
  code: string;
  explanation: string;
  lineByLine: { line: string; explanation: string }[];
}

interface CodeSnippets {
  [key: string]: CodeSnippet;
}

export function EnhancedCodeSnippetCard() {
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
      explanation: "This function establishes a connection to the user's Ethereum wallet (like MetaMask) and requests permission to access their accounts. It's typically the first step in any Web3 application and is required before you can view account information or send transactions.",
      lineByLine: [
        { 
          line: "async function connectWallet() {", 
          explanation: "Creates an asynchronous function that will return a Promise, allowing us to use await for other asynchronous operations inside." 
        },
        { 
          line: "if (typeof window.ethereum !== 'undefined') {", 
          explanation: "Checks if an Ethereum provider (like MetaMask) is available in the browser. The window.ethereum object is injected by browser wallet extensions." 
        },
        { 
          line: "const accounts = await window.ethereum.request({", 
          explanation: "Calls the standard Ethereum provider method to request access to the user's accounts. This will trigger the wallet's permission popup." 
        },
        { 
          line: "method: 'eth_requestAccounts'", 
          explanation: "The specific JSON-RPC method that requests access to view and manage the user's Ethereum accounts." 
        },
        { 
          line: "const account = accounts[0];", 
          explanation: "Gets the first (default) account from the array of accounts returned by the wallet. This is the user's active account address." 
        },
        { 
          line: "return account;", 
          explanation: "Returns the account address to the caller, which can then be used for transactions or displaying to the user." 
        },
        { 
          line: "alert(\"Please install MetaMask or another Ethereum wallet\");", 
          explanation: "If no Ethereum provider is found, alerts the user that they need to install a wallet to use the application." 
        }
      ]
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
      explanation: "This function sends Ethereum (ETH) from the user's wallet to another address. It handles the complex parts of creating a transaction, like converting between ETH and Wei (the smallest unit of Ethereum) and setting the appropriate gas fee for the transaction.",
      lineByLine: [
        { 
          line: "async function sendTransaction(toAddress, amount) {", 
          explanation: "Creates an async function that accepts a destination address and an amount of ETH to send." 
        },
        { 
          line: "const accounts = await window.ethereum.request({", 
          explanation: "Gets the user's accounts from their wallet (requires prior connection)." 
        },
        { 
          line: "const fromAddress = accounts[0];", 
          explanation: "Uses the first account (user's active account) as the sender." 
        },
        { 
          line: "const amountWei = web3.utils.toWei(amount.toString(), 'ether');", 
          explanation: "Converts the ETH amount to Wei, which is required for blockchain transactions. 1 ETH = 10^18 Wei." 
        },
        { 
          line: "const txObject = {", 
          explanation: "Creates a transaction object with all the necessary parameters for the transfer." 
        },
        { 
          line: "from: fromAddress,", 
          explanation: "The sender's address." 
        },
        { 
          line: "to: toAddress,", 
          explanation: "The recipient's address." 
        },
        { 
          line: "value: web3.utils.toHex(amountWei),", 
          explanation: "The amount to send, converted to hexadecimal format as required by the Ethereum API." 
        },
        { 
          line: "gas: '21000'", 
          explanation: "The gas limit for the transaction. 21,000 is the standard amount needed for a basic ETH transfer." 
        },
        { 
          line: "const txHash = await window.ethereum.request({", 
          explanation: "Sends the transaction to the network through the user's wallet, which will prompt them to confirm." 
        },
        { 
          line: "method: 'eth_sendTransaction',", 
          explanation: "The JSON-RPC method for sending a transaction." 
        },
        { 
          line: "return txHash;", 
          explanation: "Returns the transaction hash, which can be used to track the transaction on a block explorer." 
        }
      ]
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
      explanation: "This function retrieves the Ethereum balance for a given address. The balance is initially returned in Wei (the smallest unit), and then converted to ETH for display purposes. This is a common operation in wallets and dApps that need to show users their current balance.",
      lineByLine: [
        { 
          line: "async function getAccountBalance(address) {", 
          explanation: "Creates an async function that takes an Ethereum address as input." 
        },
        { 
          line: "const balanceWei = await web3.eth.getBalance(address);", 
          explanation: "Calls the Ethereum network to get the current balance for the address. The result is in Wei (the smallest unit of ETH)." 
        },
        { 
          line: "const balanceEth = web3.utils.fromWei(balanceWei, 'ether');", 
          explanation: "Converts the Wei balance to ETH, which is more user-friendly (1 ETH = 10^18 Wei)." 
        },
        { 
          line: "return { wei: balanceWei, eth: balanceEth };", 
          explanation: "Returns both the raw Wei value and the converted ETH value, allowing the application to use whichever is appropriate." 
        }
      ]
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
      explanation: "This function demonstrates how to interact with a smart contract on the Ethereum blockchain. It shows both reading data from a contract (which doesn't require a transaction) and writing data to a contract (which does require a transaction and gas fees). This is the foundation of how dApps interact with smart contracts.",
      lineByLine: [
        { 
          line: "const contractABI = [", 
          explanation: "Defines the ABI (Application Binary Interface), which tells Web3.js how to interact with the contract. It describes the functions available and their parameters." 
        },
        { 
          line: "\"inputs\": [], \"name\": \"getValue\",", 
          explanation: "Describes a function called getValue that takes no parameters." 
        },
        { 
          line: "\"outputs\": [{ \"type\": \"uint256\" }], \"stateMutability\": \"view\",", 
          explanation: "Indicates that getValue returns a uint256 (an unsigned integer) and is a 'view' function, meaning it doesn't modify state and doesn't cost gas." 
        },
        { 
          line: "\"inputs\": [{ \"type\": \"uint256\" }], \"name\": \"setValue\",", 
          explanation: "Describes a function called setValue that takes one uint256 parameter." 
        },
        { 
          line: "\"stateMutability\": \"nonpayable\",", 
          explanation: "Indicates that setValue modifies the contract's state and requires a transaction (and gas fees)." 
        },
        { 
          line: "const contractAddress = \"0x123...abc\";", 
          explanation: "The Ethereum address where the smart contract is deployed. Every smart contract has a unique address on the blockchain." 
        },
        { 
          line: "const contract = new web3.eth.Contract(contractABI, contractAddress);", 
          explanation: "Creates a JavaScript object that represents the smart contract, using its ABI and address." 
        },
        { 
          line: "const value = await contract.methods.getValue().call();", 
          explanation: "Calls the getValue function on the contract. The .call() indicates this is a read-only operation that doesn't require a transaction." 
        },
        { 
          line: "await contract.methods.setValue(42).send({", 
          explanation: "Calls the setValue function with a parameter of 42. The .send() indicates this will create a transaction that modifies the blockchain." 
        },
        { 
          line: "from: accounts[0]", 
          explanation: "Specifies which account will send (and pay for) the transaction." 
        }
      ]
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
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4 flex items-center">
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

        <div className="mt-4">
          <h4 className="text-md font-medium text-gray-700 mb-2">Code Explanation</h4>
          <p className="text-sm text-gray-600 mb-4">{codeSnippets[selectedSnippet].explanation}</p>

          <div className="mt-4 border-t border-gray-200 pt-4">
            <h5 className="text-sm font-medium text-gray-700 mb-2">Line-by-Line Breakdown</h5>
            <div className="space-y-3">
              {codeSnippets[selectedSnippet].lineByLine.map((item, index) => (
                <div key={index} className="text-xs">
                  <div className="font-mono bg-gray-100 p-1 mb-1 text-gray-800 rounded">{item.line}</div>
                  <div className="text-gray-600 pl-2">{item.explanation}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}