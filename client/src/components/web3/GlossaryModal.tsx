import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

// Glossary of Web3 terms and definitions
const glossaryTerms = [
  {
    term: "Address",
    definition: "A unique identifier (like a public key) that represents an account or smart contract on the blockchain. Ethereum addresses are 42 characters long and start with '0x'."
  },
  {
    term: "Blockchain",
    definition: "A distributed, immutable ledger that records transactions across many computers so that the record cannot be altered retroactively without altering all subsequent blocks."
  },
  {
    term: "Consensus Mechanism",
    definition: "The process by which a network of nodes comes to an agreement on the current state of the blockchain. Common mechanisms include Proof of Work (PoW) and Proof of Stake (PoS)."
  },
  {
    term: "dApp",
    definition: "Decentralized Application. An application built on a decentralized network that combines a smart contract and a frontend user interface."
  },
  {
    term: "ERC-20",
    definition: "A token standard that defines a common list of rules for Ethereum tokens to follow, allowing developers to program how new tokens will function within the Ethereum ecosystem."
  },
  {
    term: "ERC-721",
    definition: "A token standard for non-fungible tokens (NFTs), which are unique tokens with individual characteristics and values."
  },
  {
    term: "Ethereum",
    definition: "A decentralized, open-source blockchain with smart contract functionality. It enables developers to build and deploy decentralized applications."
  },
  {
    term: "Etherscan",
    definition: "A block explorer and analytics platform for Ethereum, which allows users to view information about transactions, addresses, tokens, prices, and other activities on the Ethereum blockchain."
  },
  {
    term: "Gas",
    definition: "The fee required to conduct a transaction or execute a contract on the Ethereum blockchain. Gas prices are denoted in 'gwei', which is a denomination of ETH (1 ETH = 10^9 gwei)."
  },
  {
    term: "Gas Limit",
    definition: "The maximum amount of gas you are willing to use on a transaction. A standard ETH transfer requires a gas limit of 21,000 units."
  },
  {
    term: "Gwei",
    definition: "A denomination of Ether (ETH). 1 Gwei equals 0.000000001 ETH (10^-9 ETH). Gas prices are typically specified in Gwei to make the numbers more readable."
  },
  {
    term: "MetaMask",
    definition: "A popular cryptocurrency wallet and gateway to blockchain applications. It's a browser extension and mobile app that allows users to manage their digital assets and interact with dApps."
  },
  {
    term: "Mining",
    definition: "The process by which new blocks are added to a blockchain, typically through solving complex mathematical problems. This process typically requires significant computational resources."
  },
  {
    term: "Node",
    definition: "Any computer that connects to the blockchain network and maintains a copy of the blockchain."
  },
  {
    term: "Private Key",
    definition: "A secure cryptographic code that allows direct access to your cryptocurrency funds. Should never be shared with others."
  },
  {
    term: "Proof of Stake (PoS)",
    definition: "A consensus mechanism where validators are selected to create new blocks based on the number of coins they hold and are willing to 'stake' as collateral."
  },
  {
    term: "Proof of Work (PoW)",
    definition: "A consensus mechanism that requires miners to solve complex mathematical puzzles to validate transactions and create new blocks."
  },
  {
    term: "Public Key",
    definition: "A cryptographic code that is derived from a private key but does not need to be kept secret. It is used to receive cryptocurrency."
  },
  {
    term: "Smart Contract",
    definition: "Self-executing code deployed on a blockchain that automatically enforces and executes the terms of an agreement when predetermined conditions are met."
  },
  {
    term: "Solidity",
    definition: "The primary programming language for writing smart contracts on Ethereum and other compatible blockchains."
  },
  {
    term: "Testnet",
    definition: "A version of a blockchain used for testing purposes. It mimics the main blockchain network but uses tokens without real-world value."
  },
  {
    term: "Token",
    definition: "A digital asset created on an existing blockchain. Tokens can represent virtually anything, from physical assets to utility within a specific ecosystem."
  },
  {
    term: "Transaction",
    definition: "The record of any transfer of cryptocurrency from one address to another, or any interaction with a smart contract, that is added to the blockchain."
  },
  {
    term: "Web3",
    definition: "The third generation of the internet, characterized by decentralization and token-based economics. Built on blockchain technology, it aims to reduce reliance on large technology companies."
  },
  {
    term: "Wallet",
    definition: "A digital tool that allows users to store, manage, and conduct transactions with their cryptocurrencies. Can be hardware devices, software applications, or web services."
  }
];

export function GlossaryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTerms = glossaryTerms.filter((item) =>
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <>
      <Button 
        variant="ghost" 
        size="sm" 
        onClick={openModal} 
        className="text-primary hover:text-indigo-700"
      >
        <i className="fa-solid fa-book mr-1"></i>
        Glossary
      </Button>

      {isOpen && (
        <div className="fixed z-10 inset-0 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                    <h3 className="text-lg leading-6 font-medium text-gray-900 flex items-center" id="modal-title">
                      <i className="fa-solid fa-book text-primary mr-2"></i>
                      Web3 Terminology Glossary
                    </h3>
                    <div className="mt-4">
                      <Input
                        type="text"
                        placeholder="Search terms..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="mb-4"
                      />
                      
                      <ScrollArea className="h-[400px] rounded-md border p-4">
                        <div className="space-y-4">
                          {filteredTerms.length > 0 ? filteredTerms.map((item) => (
                            <div key={item.term} className="pb-4 border-b border-gray-200 last:border-0">
                              <h4 className="text-md font-medium text-gray-900">{item.term}</h4>
                              <p className="mt-1 text-sm text-gray-500">{item.definition}</p>
                            </div>
                          )) : (
                            <div className="text-center py-4 text-gray-500">
                              No terms found matching your search.
                            </div>
                          )}
                        </div>
                      </ScrollArea>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <Button onClick={closeModal}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}