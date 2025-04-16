import { Card, CardContent } from "@/components/ui/card";

export function KeyConceptsCard() {
  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
          <i className="fa-solid fa-lightbulb text-primary mr-2"></i>
          Key Web3 Concepts
        </h3>
        
        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-gray-700 mb-1">Smart Contracts</h4>
            <p className="text-sm text-gray-500">
              Self-executing code stored on the blockchain that runs when predetermined conditions are met. They automate agreements so that all participants can be immediately certain of the outcome.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-700 mb-1">Decentralization</h4>
            <p className="text-sm text-gray-500">
              A core principle of Web3 where control and decision-making are distributed rather than concentrated in a single point, reducing vulnerability to central points of failure.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-700 mb-1">Gas Fees</h4>
            <p className="text-sm text-gray-500">
              Payments made by users to compensate for the computing energy required to process and validate transactions on the Ethereum blockchain.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-700 mb-1">Consensus Mechanisms</h4>
            <p className="text-sm text-gray-500">
              Protocols that ensure all nodes in the blockchain network agree on the validity of transactions, with Proof of Stake and Proof of Work being the most common.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
