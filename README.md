# Edarya Admin Dashboard

A modern, responsive admin dashboard built with React, TypeScript, and shadcn/ui components.

## Features

- 🎨 **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🚀 **Fast Development**: Built with Vite for lightning-fast development
- 🔒 **Type Safe**: Full TypeScript support for better development experience
- 🎯 **Component Library**: Reusable UI components following best practices
- 📊 **Dashboard Views**: Overview, Users, Analytics, Reports, and Settings

## Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **State Management**: React Hooks

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd edarya-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/            # shadcn/ui components
│   └── Sidebar.tsx    # Navigation sidebar
├── pages/             # Page components
│   ├── Dashboard.tsx  # Main dashboard
│   ├── Users.tsx      # User management
│   ├── Analytics.tsx  # Analytics view
│   ├── Reports.tsx    # Reports center
│   └── Settings.tsx   # Settings panel
├── lib/               # Utility functions
│   └── utils.ts       # Common utilities
├── App.tsx            # Main app component
└── main.tsx           # App entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Customization

### Adding New Pages

1. Create a new page component in `src/pages/`
2. Add the route to `src/App.tsx`
3. Add navigation item to `src/components/Sidebar.tsx`

### Styling

The project uses Tailwind CSS with custom CSS variables for theming. You can customize colors and other design tokens in:

- `src/index.css` - CSS variables and global styles
- `tailwind.config.js` - Tailwind configuration

### Components

All UI components are built using shadcn/ui patterns. You can add new components by:

1. Creating them in `src/components/ui/`
2. Following the established patterns with proper TypeScript types
3. Using the `cn` utility for class name merging

## Contributing

1. Follow the existing code style and patterns
2. Ensure all components are properly typed
3. Test responsive behavior on different screen sizes
4. Use semantic HTML and accessible components

## License

This project is licensed under the MIT License.

## Support

For questions or issues, please open an issue in the repository or contact the development team.
