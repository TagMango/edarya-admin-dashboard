# ActiveCreators Context

This context provides access to active creators data throughout the application. It automatically fetches data when the app loads and provides loading states, error handling, and refetch capabilities.

## Usage

### 1. Provider Setup

The `ActiveCreatorsProvider` is already set up in `main.tsx` and wraps the entire application, so the context is available everywhere.

### 2. Using the Hook

```tsx
import { useActiveCreators } from '@/contexts/ActiveCreatorsContext';

function MyComponent() {
  const { activeCreators, loading, error, refetch } = useActiveCreators();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Active Creators: {activeCreators.length}</h2>
      {activeCreators.map(creator => (
        <div key={creator._id}>{creator.title}</div>
      ))}
      <button onClick={refetch}>Refresh Data</button>
    </div>
  );
}
```

### 3. Available Data

The context provides:

- `activeCreators`: Array of Creator objects
- `loading`: Boolean indicating if data is being fetched
- `error`: String containing error message (null if no error)
- `refetch`: Function to manually refresh the data

### 4. Creator Object Structure

```tsx
interface Creator {
  _id: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  title: string;
  affiliate: string;
  host: string;
  creator: string;
  userCount: number;
  revenue: number;
  orderCount: number;
}
```

### 5. Automatic Data Fetching

The context automatically calls the GET `/edarya/active-creators` API endpoint when the app loads. No manual setup is required.

## Example Components

See `src/components/ActiveCreatorsDisplay.tsx` for a complete example of how to use this context.
