# Next.js Dashboard Application

A modern dashboard application built with Next.js, TypeScript, and Tailwind CSS, featuring a responsive design and rich UI components from Radix UI.

## Features

- 📊 Interactive data visualization with Recharts
- 🌓 Dark/Light mode support
- 📱 Fully responsive design
- 🎨 Customizable UI components
- 🔍 Advanced filtering and search capabilities
- 📋 Data table with sorting and pagination
- ⚡ Fast page loads with Next.js

## Tech Stack

- [Next.js](https://nextjs.org/) - React framework for production
- [TypeScript](https://www.typescriptlang.org/) - Static type checking
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Radix UI](https://www.radix-ui.com/) - Unstyled, accessible components
- [Recharts](https://recharts.org/) - Data visualization library
- [React Hook Form](https://react-hook-form.com/) - Form handling
- [Zod](https://zod.dev/) - Schema validation
- [date-fns](https://date-fns.org/) - Date manipulation

## Getting Started

### Prerequisites

- Node.js 18.x or later
- pnpm 10.x or later

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd <project-directory>
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Start the development server:

   ```bash
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Create production build
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## Project Structure

```
├── app/               # Next.js app directory
├── components/        # React components
│   ├── ui/           # Reusable UI components
│   └── ...          # Feature-specific components
├── hooks/            # Custom React hooks
├── lib/              # Utility functions and data
├── public/           # Static assets
└── styles/           # Global styles
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
