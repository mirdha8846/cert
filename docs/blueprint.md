# **App Name**: Solana Credentials

## Core Features:

- College Authentication: Enable colleges to register and log in securely with Firebase email/password authentication, each with a dedicated dashboard.
- Phantom Wallet Integration: Integrate Phantom Wallet using Solana Wallet Adapter, displaying the connected wallet address and requiring wallet connection for NFT minting.
- Student NFT Minting System: Allow colleges to manually add student data (name, roll number, semester, subjects, marks, grades) to generate Student NFT Collections (parent NFTs) and mint Semester NFTs (child NFTs).
- NFT Metadata Storage: Store student NFT metadata (student details, college name, semester, grades, issue date, mint address) on IPFS via Pinata or NFT.Storage.
- College Dashboard: Display total registered students, number of NFTs minted, and provide tools to manage students (update details, reissue NFT) through a modern dashboard layout.
- UI Components with Toast Notifications: Implement a modern UI using shadcn/ui or Material UI components, including toast notifications for successful transactions.

## Style Guidelines:

- Primary color: Deep purple (#673AB7), reflecting Solana's brand while hinting at academic authority.
- Background color: Light grey (#F5F5F5), provides a clean, neutral backdrop for the purple accents.
- Accent color: Soft lavender (#E1BEE7) offers gentle highlights without overpowering the design.
- Body and headline font: 'Inter' (sans-serif) for a modern, readable interface.
- Crisp, minimalist icons representing academic fields and NFT functionalities.
- Responsive grid layout, adapting seamlessly to various screen sizes with a focus on mobile-friendliness.
- Subtle transitions and loading animations to enhance the user experience, particularly during NFT minting.