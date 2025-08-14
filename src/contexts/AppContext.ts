import { createContext, useContext } from "react";
import { Creator } from "../services/api";

export interface AppContextType {
  activeCreators: Creator[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export function useAppContext(): AppContextType {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error(
      "useActiveCreators must be used within an AppContextProvider"
    );
  }
  return context;
}
