"use client";
import Image from "next/image";
import styles from "./page.module.css";
import { Wallet } from "@coinbase/onchainkit/wallet";
import { useAccount, useBalance, useSignMessage } from "wagmi";
import { baseSepolia } from "viem/chains";
import { useGreeter } from "@/src/hooks/useGreeter";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ExternalLink, CheckCircle } from "lucide-react";

export default function Home() {
  const { address, isConnected, chain } = useAccount();
  const { data: balance } = useBalance({ address });
  const {
    signMessage,
    data: signature,
    isPending: isSignPending,
  } = useSignMessage();
  const isCorrectNetwork = chain?.id === baseSepolia.id;
  const {
    greeting,
    setGreeting,
    isWritePending,
    isConfirming,
    isConfirmed,
    refetchGreeting,
    transactionHash,
    readError,
    writeError,
    confirmError,
  } = useGreeter();
  const [message, setMessage] = useState("Hello from Base Batches Day 2!");
  const [newGreeting, setNewGreeting] = useState("");

  const handleSignMessage = () => {
    signMessage({ message });
  };

  const handleSetNewGreeting = () => {
    if (newGreeting.trim() !== "") {
      setGreeting(newGreeting);
    }
  };

  useEffect(() => {
    if (isConfirmed) {
      refetchGreeting();
      setNewGreeting("");
    }
  }, [isConfirmed]);

  return (
    <div className={styles.container}>
      <header className={styles.headerWrapper}>
        <Wallet />
      </header>

      <div className="max-w-2xl mx-auto px-6 py-8 w-full">
        <h1 className="text-4xl font-bold text-center mb-8 text-foreground">
          Base Batches - Day 2
        </h1>
        {isConnected && address && (
          <div className="space-y-8">
            {!isCorrectNetwork && (
              <Alert variant="destructive">
                <AlertDescription>
                  <div className="space-y-1">
                    <p className="font-medium">
                      ⚠️ Wrong Network! Please switch to {baseSepolia.name} in
                      your wallet.
                    </p>
                    <p className="text-sm">
                      Current network: {chain?.id ?? "Unknown"}
                    </p>
                    <p className="text-sm">
                      Expected Network: {baseSepolia.name}
                    </p>
                  </div>
                </AlertDescription>
              </Alert>
            )}
            <Card>
              <CardHeader>
                <CardTitle>Wallet Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Connected Address:
                  </p>
                  <p className="font-mono text-sm bg-muted px-3 py-2 rounded border break-all">
                    {address}
                  </p>
                </div>
                {balance && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">
                      ETH Balance:
                    </p>
                    <p className="text-lg font-semibold text-primary">
                      {parseFloat(balance.formatted).toFixed(4)}{" "}
                      {balance.symbol}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sign a Message (Gasless)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">
                    Message to sign:
                  </label>
                  <Input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Enter a message to sign"
                  />
                </div>
                <Button onClick={handleSignMessage} disabled={isSignPending}>
                  {isSignPending ? "Signing..." : "Sign Message"}
                </Button>

                {signature && (
                  <div className="mt-6 p-4 bg-muted rounded-lg space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">
                      Signature:
                    </p>
                    <p className="font-mono text-xs break-all text-foreground">
                      {signature}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Greeter Contract</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Current Greeting:
                  </p>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <p className="font-semibold text-blue-900">
                      {greeting || "No greeting set yet"}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Update Greeting:
                  </p>
                  <Input
                    type="text"
                    value={newGreeting}
                    onChange={(e) => setNewGreeting(e.target.value)}
                    placeholder="Enter new greeting"
                  />
                  <Button
                    onClick={handleSetNewGreeting}
                    disabled={
                      isWritePending || isConfirming || !newGreeting.trim()
                    }
                    className="w-full"
                  >
                    {isWritePending
                      ? "Writing..."
                      : isConfirming
                      ? "Confirming..."
                      : "Update Greeting"}
                  </Button>
                </div>

                {transactionHash && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">
                      Transaction Hash:
                    </p>
                    <a
                      href={`https://sepolia.basescan.org/tx/${transactionHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 underline text-sm font-mono break-all"
                    >
                      {transactionHash}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}

                {isConfirmed && (
                  <Alert className="border-green-200 bg-green-50">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      Greeting updated successfully!
                    </AlertDescription>
                  </Alert>
                )}

                {(writeError || confirmError || readError) && (
                  <Alert variant="destructive">
                    <AlertDescription>
                      {writeError?.message ||
                        confirmError?.message ||
                        readError?.message ||
                        "An error occurred"}
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
