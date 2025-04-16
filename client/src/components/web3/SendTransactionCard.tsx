import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { useWallet } from "./WalletContext";

export function SendTransactionCard() {
  const { isConnected, sendTransaction } = useWallet();
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [addressError, setAddressError] = useState("");
  const [amountError, setAmountError] = useState("");
  const [txStatus, setTxStatus] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [txHash, setTxHash] = useState("");

  const validateAddress = (address: string) => {
    if (!address) {
      setAddressError("");
      return false;
    }
    
    const isValid = address.startsWith("0x") && address.length === 42;
    setAddressError(isValid ? "" : "Please enter a valid Ethereum address");
    return isValid;
  };

  const validateAmount = (amount: string) => {
    if (!amount) {
      setAmountError("");
      return false;
    }
    
    const value = parseFloat(amount);
    const isValid = !isNaN(value) && value >= 0.001 && value <= 10;
    setAmountError(isValid ? "" : "Amount must be between 0.001 and 10 ETH");
    return isValid;
  };

  const handleSendTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const isAddressValid = validateAddress(recipient);
    const isAmountValid = validateAmount(amount);
    
    if (!isAddressValid || !isAmountValid) {
      return;
    }
    
    setTxStatus("pending");
    
    try {
      const hash = await sendTransaction(recipient, amount);
      if (hash) {
        setTxHash(hash);
        setTxStatus("success");
        
        // Reset form
        setRecipient("");
        setAmount("");
      } else {
        setTxStatus("error");
      }
    } catch (error) {
      console.error("Transaction error:", error);
      setTxStatus("error");
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4 flex items-center">
          <i className="fa-solid fa-paper-plane text-primary mr-2"></i>
          Send Test Transaction
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <i className="fa-solid fa-circle-question text-gray-400 text-sm ml-2"></i>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs bg-gray-800 text-white p-2">
                Create and send an Ethereum transaction on the testnet, which allows you to practice without using real funds.
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </h3>

        {!isConnected ? (
          <div className="py-8">
            <div className="text-center">
              <i className="fa-solid fa-lock text-gray-300 text-5xl mb-4"></i>
              <p className="text-gray-500">Connect your wallet to send transactions</p>
            </div>
          </div>
        ) : (
          <>
            <form onSubmit={handleSendTransaction}>
              <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                <div className="sm:col-span-6">
                  <Label htmlFor="recipient-address" className="flex items-center">
                    Recipient Address
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <i className="fa-solid fa-circle-question text-gray-400 text-xs ml-2"></i>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs bg-gray-800 text-white p-2">
                          Ethereum addresses are 42 character hexadecimal strings that start with '0x'. They represent accounts or smart contracts on the blockchain.
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Label>
                  <div className="mt-1">
                    <Input
                      id="recipient-address"
                      value={recipient}
                      onChange={(e) => {
                        setRecipient(e.target.value);
                        validateAddress(e.target.value);
                      }}
                      placeholder="0x..."
                    />
                  </div>
                  {addressError && <p className="mt-1 text-sm text-red-500">{addressError}</p>}
                </div>

                <div className="sm:col-span-3">
                  <Label htmlFor="amount" className="flex items-center">
                    Amount (ETH)
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <i className="fa-solid fa-circle-question text-gray-400 text-xs ml-2"></i>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs bg-gray-800 text-white p-2">
                          Ether (ETH) can be divided into smaller units. The smallest is Wei (1 ETH = 10^18 Wei).
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Label>
                  <div className="mt-1">
                    <Input
                      id="amount"
                      type="number"
                      step="0.001"
                      min="0.001"
                      max="10"
                      value={amount}
                      onChange={(e) => {
                        setAmount(e.target.value);
                        validateAmount(e.target.value);
                      }}
                      placeholder="0.01"
                    />
                  </div>
                  {amountError && <p className="mt-1 text-sm text-red-500">{amountError}</p>}
                </div>

                <div className="sm:col-span-3">
                  <Label htmlFor="gas-limit" className="flex items-center">
                    Gas Limit
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <i className="fa-solid fa-circle-question text-gray-400 text-xs ml-2"></i>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs bg-gray-800 text-white p-2">
                          Gas limit sets the maximum amount of computational work you're willing to pay for in a transaction. Standard ETH transfers typically require 21,000 gas units.
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Label>
                  <div className="mt-1">
                    <Input
                      id="gas-limit"
                      type="number"
                      defaultValue="21000"
                      readOnly
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <Button type="submit" disabled={txStatus === "pending"}>
                  <i className="fa-solid fa-paper-plane mr-2"></i>
                  {txStatus === "pending" ? "Sending..." : "Send Transaction"}
                </Button>
              </div>
            </form>

            {txStatus !== "idle" && (
              <div className="mt-6">
                <div className={`rounded-md p-4 ${
                  txStatus === "pending" ? "bg-blue-50" :
                  txStatus === "success" ? "bg-green-50" :
                  "bg-red-50"
                }`}>
                  <div className="flex">
                    <div className="flex-shrink-0">
                      {txStatus === "pending" ? (
                        <i className="fa-solid fa-circle-notch fa-spin text-blue-400"></i>
                      ) : txStatus === "success" ? (
                        <i className="fa-solid fa-check-circle text-green-500"></i>
                      ) : (
                        <i className="fa-solid fa-times-circle text-red-500"></i>
                      )}
                    </div>
                    <div className="ml-3">
                      <h3 className={`text-sm font-medium ${
                        txStatus === "pending" ? "text-blue-800" :
                        txStatus === "success" ? "text-green-800" :
                        "text-red-800"
                      }`}>
                        {txStatus === "pending" ? "Transaction Pending" :
                        txStatus === "success" ? "Transaction Confirmed" :
                        "Transaction Failed"}
                      </h3>
                      <div className={`mt-2 text-sm ${
                        txStatus === "pending" ? "text-blue-700" :
                        txStatus === "success" ? "text-green-700" :
                        "text-red-700"
                      }`}>
                        <p>
                          {txStatus === "pending" ? "Your transaction has been submitted to the network and is waiting for confirmation." :
                          txStatus === "success" ? `Successfully sent ${amount} ETH to ${recipient}` :
                          "There was an error processing your transaction. Please try again."}
                        </p>
                      </div>
                      {txStatus === "success" && txHash && (
                        <div className="mt-2">
                          <a
                            href={`https://sepolia.etherscan.io/tx/${txHash}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium text-blue-600 hover:text-blue-500"
                          >
                            View on Block Explorer <i className="fa-solid fa-arrow-up-right-from-square ml-1"></i>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
