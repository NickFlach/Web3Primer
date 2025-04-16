import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GlossaryModal } from "./GlossaryModal";

export function ResourcesCard() {
  const downloadEthereumDevCheatSheet = () => {
    // This would normally download a real PDF file
    // Instead, we'll create a text-based version using data URLs
    const content = `
ETHEREUM DEVELOPMENT CHEAT SHEET

COMMON ETHEREUM UNITS
- Wei: 1 Wei = 0.000000000000000001 ETH (10^-18 ETH)
- Gwei: 1 Gwei = 0.000000001 ETH (10^-9 ETH)
- Ether: 1 ETH

DATA TYPES IN SOLIDITY
- bool: true/false
- int/uint: Signed/unsigned integers (8-256 bits)
- address: Ethereum address (20 bytes)
- bytes: Dynamic byte array
- string: UTF-8 string
- mapping: Key-value store (like a hash table)
- struct: Custom data structure
- array: Collection of same type

COMMON FUNCTIONS IN ETHERS.JS
- connect wallet: provider.getSigner()
- get balance: provider.getBalance(address)
- send transaction: signer.sendTransaction({to, value})
- create contract: new ethers.Contract(address, abi, signer)
- call contract function: contract.functionName(params)

GAS CONCEPTS
- Gas Price: Cost per unit of gas (in Gwei)
- Gas Limit: Maximum gas allowed for transaction
- Gas Used: Actual gas consumed by transaction
- Base Fee: Network-determined minimum gas price
- Priority Fee: Optional tip to miners

TRANSACTION FIELDS
- from: Sender address
- to: Recipient address (or empty for contract creation)
- value: Amount of ETH to send (in Wei)
- data: Function call data or contract bytecode
- nonce: Transaction count of the sender
- gasLimit: Maximum gas allowed
- gasPrice: Price per unit of gas
- chainId: Network identifier

COMMON ETHEREUM NETWORKS
- Mainnet: 1
- Sepolia (testnet): 11155111
- Goerli (testnet): 5
- Local development: Usually 1337
`;

    const element = document.createElement("a");
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(content));
    element.setAttribute("download", "ethereum_cheat_sheet.txt");
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const downloadWeb3GlossaryPDF = () => {
    // Again, this would normally download a real PDF file
    const content = `
WEB3 TERMINOLOGY GLOSSARY

Address: A unique identifier (like a public key) that represents an account or smart contract on the blockchain. Ethereum addresses are 42 characters long and start with '0x'.

Blockchain: A distributed, immutable ledger that records transactions across many computers so that the record cannot be altered retroactively without altering all subsequent blocks.

Consensus Mechanism: The process by which a network of nodes comes to an agreement on the current state of the blockchain. Common mechanisms include Proof of Work (PoW) and Proof of Stake (PoS).

dApp: Decentralized Application. An application built on a decentralized network that combines a smart contract and a frontend user interface.

ERC-20: A token standard that defines a common list of rules for Ethereum tokens to follow, allowing developers to program how new tokens will function within the Ethereum ecosystem.

Gas: The fee required to conduct a transaction or execute a contract on the Ethereum blockchain. Gas prices are denoted in 'gwei', which is a denomination of ETH.

Smart Contract: Self-executing code deployed on a blockchain that automatically enforces and executes the terms of an agreement when predetermined conditions are met.

Web3: The third generation of the internet, characterized by decentralization and token-based economics. Built on blockchain technology, it aims to reduce reliance on large technology companies.

Wallet: A digital tool that allows users to store, manage, and conduct transactions with their cryptocurrencies. Can be hardware devices, software applications, or web services.
`;

    const element = document.createElement("a");
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(content));
    element.setAttribute("download", "web3_glossary.txt");
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4 flex items-center">
          <i className="fa-solid fa-graduation-cap text-primary mr-2"></i>
          Learning Resources
          <GlossaryModal />
        </h3>

        <Tabs defaultValue="downloads">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="downloads">Downloads</TabsTrigger>
            <TabsTrigger value="links">External Resources</TabsTrigger>
          </TabsList>
          
          <TabsContent value="downloads" className="mt-4">
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-primary bg-opacity-10 rounded-full p-2">
                    <i className="fa-solid fa-file-pdf text-primary"></i>
                  </div>
                  <div className="ml-4 flex-1">
                    <h4 className="text-sm font-medium text-gray-900">Ethereum Development Cheat Sheet</h4>
                    <p className="mt-1 text-xs text-gray-500">A quick reference guide for common Ethereum development concepts, functions, and best practices.</p>
                    <div className="mt-2">
                      <Button onClick={downloadEthereumDevCheatSheet} size="sm" variant="outline" className="text-xs">
                        <i className="fa-solid fa-download mr-1"></i>
                        Download
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-primary bg-opacity-10 rounded-full p-2">
                    <i className="fa-solid fa-book text-primary"></i>
                  </div>
                  <div className="ml-4 flex-1">
                    <h4 className="text-sm font-medium text-gray-900">Web3 Terminology Glossary</h4>
                    <p className="mt-1 text-xs text-gray-500">A comprehensive guide to common terms and concepts in Web3, blockchain, and cryptocurrency.</p>
                    <div className="mt-2">
                      <Button onClick={downloadWeb3GlossaryPDF} size="sm" variant="outline" className="text-xs">
                        <i className="fa-solid fa-download mr-1"></i>
                        Download
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="links" className="mt-4">
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
                <h4 className="text-sm font-medium text-gray-900">Official Documentation</h4>
                <div className="mt-2 space-y-2">
                  <a 
                    href="https://ethereum.org/en/developers/docs/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center"
                  >
                    <i className="fa-solid fa-arrow-up-right-from-square mr-1"></i>
                    Ethereum Developer Documentation
                  </a>
                  <a 
                    href="https://docs.ethers.org/v6/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center"
                  >
                    <i className="fa-solid fa-arrow-up-right-from-square mr-1"></i>
                    Ethers.js Documentation
                  </a>
                  <a 
                    href="https://web3js.readthedocs.io/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center"
                  >
                    <i className="fa-solid fa-arrow-up-right-from-square mr-1"></i>
                    Web3.js Documentation
                  </a>
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
                <h4 className="text-sm font-medium text-gray-900">Learning Platforms</h4>
                <div className="mt-2 space-y-2">
                  <a 
                    href="https://cryptozombies.io/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center"
                  >
                    <i className="fa-solid fa-arrow-up-right-from-square mr-1"></i>
                    CryptoZombies - Learn Solidity Through Games
                  </a>
                  <a 
                    href="https://university.alchemy.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center"
                  >
                    <i className="fa-solid fa-arrow-up-right-from-square mr-1"></i>
                    Alchemy University
                  </a>
                  <a 
                    href="https://www.useweb3.xyz/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center"
                  >
                    <i className="fa-solid fa-arrow-up-right-from-square mr-1"></i>
                    UseWeb3 - Curated Web3 Resources
                  </a>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
                <h4 className="text-sm font-medium text-gray-900">Development Tools</h4>
                <div className="mt-2 space-y-2">
                  <a 
                    href="https://hardhat.org/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center"
                  >
                    <i className="fa-solid fa-arrow-up-right-from-square mr-1"></i>
                    Hardhat - Ethereum Development Environment
                  </a>
                  <a 
                    href="https://trufflesuite.com/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center"
                  >
                    <i className="fa-solid fa-arrow-up-right-from-square mr-1"></i>
                    Truffle Suite - Development Framework
                  </a>
                  <a 
                    href="https://remix.ethereum.org/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center"
                  >
                    <i className="fa-solid fa-arrow-up-right-from-square mr-1"></i>
                    Remix IDE - Browser-based Solidity IDE
                  </a>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}