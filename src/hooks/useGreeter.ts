import {
  useReadContract,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi";
import { GREETER_ABI, GREETER_CONTRACT_ADDRESS } from "../contracts/Greeter";
import { baseSepolia } from "viem/chains";
import { useCallback } from "react";

export const useGreeter = () => {
  const {
    data: greeting,
    refetch: refetchGreeting,
    error: readError,
  } = useReadContract({
    address: GREETER_CONTRACT_ADDRESS,
    abi: GREETER_ABI,
    functionName: "greet",
    chainId: baseSepolia.id,
  });

  const {
    writeContract,
    data: hash,
    isPending: isWritePending,
    error: writeError,
  } = useWriteContract();

  const {
    isLoading: isConfirming,
    isSuccess: isConfirmed,
    error: confirmError,
  } = useWaitForTransactionReceipt({
    hash,
    chainId: baseSepolia.id,
  });

  const setGreeting = useCallback(
    (newGreeting: string) => {
      writeContract({
        address: GREETER_CONTRACT_ADDRESS,
        abi: GREETER_ABI,
        functionName: "setGreeting",
        args: [newGreeting],
        chainId: baseSepolia.id,
      });
    },
    [writeContract],
  );

  return {
    greeting,
    setGreeting,
    refetchGreeting,
    isWritePending,
    isConfirming,
    isConfirmed,
    readError,
    writeError,
    confirmError,
    transactionHash: hash,
  };
};
