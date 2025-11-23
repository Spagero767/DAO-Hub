# DAO Hub

DAO Hub is a comprehensive dashboard application for Decentralized Autonomous Organizations (DAOs). It provides tools to streamline operations, manage proposals, track membership, and oversee the treasury.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **UI**: [React](https://reactjs.org/) with [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Generative AI**: [Firebase Genkit](https://firebase.google.com/docs/genkit)
- **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## Features

- **Dashboard**: An overview of key DAO metrics, including treasury value, member count, active proposals, and participation rates.
- **Proposals**: Create, view, and vote on DAO proposals. Includes AI-powered summaries for long proposals.
- **Members**: View a list of all DAO members, their roles, and activity scores.
- **Tasks**: A simple kanban-style board to track tasks assigned to members.
- **Treasury**: A detailed view of the DAO's financial assets and recent transactions.

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd dao-hub
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

### Running the Development Server

To start the development server, run:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## Project Structure

- `src/app/`: Contains the main pages of the application, following the Next.js App Router structure.
- `src/components/`: Shared React components used throughout the application.
- `src/components/ui/`: UI components from ShadCN.
- `src/lib/`: Contains utility functions, data definitions, and mock data.
- `src/ai/`: Contains Genkit flows for AI-powered features.
- `public/`: Static assets.
