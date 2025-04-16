import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function LearningPathCard() {
  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4 flex items-center">
          <i className="fa-solid fa-road text-primary mr-2"></i>
          Learning Paths
        </h3>

        <Tabs defaultValue="beginner">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="beginner">Beginner</TabsTrigger>
            <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
          </TabsList>
          
          <TabsContent value="beginner" className="mt-4">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-sm font-medium">
                  1. Blockchain Fundamentals
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 text-sm text-gray-500">
                    <p>Start with understanding the basics of blockchain technology:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>What is a blockchain and how does it work</li>
                      <li>Distributed ledger technology</li>
                      <li>Consensus mechanisms (PoW, PoS)</li>
                      <li>Public vs. private blockchains</li>
                    </ul>
                    <p className="mt-2 text-xs text-blue-600">Estimated time: 2-3 hours</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-sm font-medium">
                  2. Cryptocurrency Basics
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 text-sm text-gray-500">
                    <p>Learn about digital currencies and tokens:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>What is cryptocurrency</li>
                      <li>Bitcoin vs. Ethereum</li>
                      <li>Types of tokens (utility, security, etc.)</li>
                      <li>Wallets and key management</li>
                    </ul>
                    <p className="mt-2 text-xs text-blue-600">Estimated time: 2-3 hours</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-sm font-medium">
                  3. Ethereum Introduction
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 text-sm text-gray-500">
                    <p>Understand the Ethereum ecosystem:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Ethereum's purpose and capabilities</li>
                      <li>Ether (ETH) as a cryptocurrency</li>
                      <li>Gas fees and transaction costs</li>
                      <li>Ethereum account types (EOA vs. Contract)</li>
                    </ul>
                    <p className="mt-2 text-xs text-blue-600">Estimated time: 3-4 hours</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-sm font-medium">
                  4. Web3 Wallet Setup
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 text-sm text-gray-500">
                    <p>Set up your development environment:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Install MetaMask or another Ethereum wallet</li>
                      <li>Connect to a testnet</li>
                      <li>Get test ETH from a faucet</li>
                      <li>Send your first test transaction</li>
                    </ul>
                    <p className="mt-2 text-xs text-blue-600">Estimated time: 1-2 hours</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </TabsContent>
          
          <TabsContent value="intermediate" className="mt-4">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-sm font-medium">
                  1. Smart Contract Basics
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 text-sm text-gray-500">
                    <p>Learn the fundamentals of smart contracts:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>What are smart contracts</li>
                      <li>Introduction to Solidity language</li>
                      <li>Contract structure and lifecycle</li>
                      <li>Simple contract examples</li>
                    </ul>
                    <p className="mt-2 text-xs text-blue-600">Estimated time: 5-6 hours</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-sm font-medium">
                  2. Web3.js & Ethers.js Libraries
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 text-sm text-gray-500">
                    <p>Explore JavaScript libraries for Ethereum development:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Setting up a development environment</li>
                      <li>Connecting to the Ethereum network</li>
                      <li>Reading blockchain data</li>
                      <li>Creating and sending transactions</li>
                    </ul>
                    <p className="mt-2 text-xs text-blue-600">Estimated time: 4-5 hours</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-sm font-medium">
                  3. Token Standards
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 text-sm text-gray-500">
                    <p>Understand common Ethereum token standards:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>ERC-20 fungible tokens</li>
                      <li>ERC-721 non-fungible tokens (NFTs)</li>
                      <li>ERC-1155 multi-token standard</li>
                      <li>Implementing a basic token</li>
                    </ul>
                    <p className="mt-2 text-xs text-blue-600">Estimated time: 4-5 hours</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-sm font-medium">
                  4. Building dApps
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 text-sm text-gray-500">
                    <p>Create your first decentralized application:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Frontend integration with smart contracts</li>
                      <li>User authentication with wallets</li>
                      <li>Reading and writing to the blockchain</li>
                      <li>Development tools and frameworks</li>
                    </ul>
                    <p className="mt-2 text-xs text-blue-600">Estimated time: 8-10 hours</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </TabsContent>
          
          <TabsContent value="advanced" className="mt-4">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-sm font-medium">
                  1. Advanced Smart Contracts
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 text-sm text-gray-500">
                    <p>Deepen your understanding of smart contract development:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Gas optimization techniques</li>
                      <li>Security best practices</li>
                      <li>Contract upgradability patterns</li>
                      <li>Complex contract interactions</li>
                    </ul>
                    <p className="mt-2 text-xs text-blue-600">Estimated time: 10-12 hours</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-sm font-medium">
                  2. DeFi Concepts & Protocols
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 text-sm text-gray-500">
                    <p>Explore decentralized finance applications:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Decentralized exchanges (DEXs)</li>
                      <li>Lending and borrowing platforms</li>
                      <li>Yield farming and liquidity mining</li>
                      <li>Stablecoins and synthetic assets</li>
                    </ul>
                    <p className="mt-2 text-xs text-blue-600">Estimated time: 12-15 hours</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-sm font-medium">
                  3. Layer 2 Solutions
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 text-sm text-gray-500">
                    <p>Learn about scaling solutions for Ethereum:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Rollups (Optimistic and zk-Rollups)</li>
                      <li>State channels and payment channels</li>
                      <li>Sidechains and plasma chains</li>
                      <li>Integrating L2 solutions in your dApp</li>
                    </ul>
                    <p className="mt-2 text-xs text-blue-600">Estimated time: 8-10 hours</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-sm font-medium">
                  4. Blockchain Interoperability
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 text-sm text-gray-500">
                    <p>Understand cross-chain communication:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Blockchain bridges</li>
                      <li>Cross-chain messaging protocols</li>
                      <li>Multi-chain dApp architecture</li>
                      <li>Polkadot, Cosmos, and other interoperability projects</li>
                    </ul>
                    <p className="mt-2 text-xs text-blue-600">Estimated time: 10-12 hours</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}