import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { useWallet } from "./WalletContext";

export function WalletInfoCard() {
  const { balance, isConnected, connect, transactions, isConnecting } = useWallet();

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4 flex items-center">
          <i className="fa-solid fa-wallet text-primary mr-2"></i>
          Wallet Information
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <i className="fa-solid fa-circle-question text-gray-400 text-sm ml-2"></i>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs bg-gray-800 text-white p-2">
                A Web3 wallet serves as your digital identity on the blockchain, storing your private keys and allowing you to interact with decentralized applications.
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </h3>

        {!isConnected ? (
          <div className="py-8">
            <div className="text-center">
              <i className="fa-solid fa-plug-circle-xmark text-gray-300 text-5xl mb-4"></i>
              <p className="text-gray-500 mb-4">Connect your wallet to view your information</p>
              <Button onClick={connect} disabled={isConnecting}>
                <i className="fa-solid fa-wallet mr-2"></i>
                {isConnecting ? "Connecting..." : "Connect Wallet"}
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="bg-gray-50 overflow-hidden shadow rounded-md">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 bg-primary bg-opacity-10 rounded-full p-3">
                      <i className="fa-solid fa-coins text-primary"></i>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate flex items-center">
                          ETH Balance
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <i className="fa-solid fa-circle-question text-gray-400 text-xs ml-2"></i>
                              </TooltipTrigger>
                              <TooltipContent className="max-w-xs bg-gray-800 text-white p-2">
                                Ether (ETH) is the native cryptocurrency of the Ethereum blockchain, used to pay for transactions and computational services.
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </dt>
                        <dd>
                          <div className="text-lg font-medium text-gray-900">
                            {balance ? `${Number(balance).toFixed(4)} ETH` : "Loading..."}
                          </div>
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 overflow-hidden shadow rounded-md">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 bg-green-100 rounded-full p-3">
                      <i className="fa-solid fa-gas-pump text-green-600"></i>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate flex items-center">
                          Current Gas Price
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <i className="fa-solid fa-circle-question text-gray-400 text-xs ml-2"></i>
                              </TooltipTrigger>
                              <TooltipContent className="max-w-xs bg-gray-800 text-white p-2">
                                Gas is the fee required to perform a transaction on the Ethereum network. This price fluctuates based on network demand.
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </dt>
                        <dd>
                          <div className="text-lg font-medium text-gray-900">15 Gwei</div>
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <h4 className="text-md font-medium text-gray-700 mb-3 flex items-center">
                Recent Transactions
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <i className="fa-solid fa-circle-question text-gray-400 text-xs ml-2"></i>
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs bg-gray-800 text-white p-2">
                      Blockchain transactions are immutable records of value transfers or smart contract interactions, stored permanently on the blockchain.
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </h4>

              <div className="overflow-x-auto rounded-md border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hash</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {transactions.length > 0 ? (
                      transactions.map((tx, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-500">{tx.hash}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{tx.type}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{tx.amount}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              tx.status === "Confirmed" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                            }`}>
                              {tx.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500">
                          No transactions found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
