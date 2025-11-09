"use client";

import { useWallet } from '@/lib/wallet-context';
import { Button } from './ui/button';
import { Wallet, LogOut, CheckCircle } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';

export function WalletConnect() {
  const { connected, publicKey, connect, disconnect } = useWallet();

  if (connected && publicKey) {
    const shortAddress = `${publicKey.slice(0, 6)}...${publicKey.slice(-4)}`;
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">
            <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
            {shortAddress}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
            <DropdownMenuLabel>Wallet Connected</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem disabled>
                {publicKey}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={disconnect} className="text-destructive">
                <LogOut className="mr-2 h-4 w-4"/>
                Disconnect
            </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <Button onClick={connect}>
      <Wallet className="mr-2 h-4 w-4" />
      Connect Wallet
    </Button>
  );
}
