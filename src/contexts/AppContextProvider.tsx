import { Creator, dashboardApi } from "@/services/api";
import { ReactNode, useEffect, useState } from "react";
import { AppContext, AppContextType } from "./AppContext";

interface AppContextProviderProps {
    children: ReactNode;
  }

const AppContextProvider: React.FC<AppContextProviderProps> = ({ children }) => {
    const [activeCreators, setActiveCreators] = useState<Creator[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
  
    const fetchActiveCreators = async () => {
      try {
        setLoading(true);
        setError(null);
        const creators = await dashboardApi.getActiveCreators();
        setActiveCreators(creators);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch active creators');
      } finally {
        setLoading(false);
      }
    };
  
    useEffect(() => {
      fetchActiveCreators();
    }, []);
  
    const refetch = async () => {
      await fetchActiveCreators();
    };
  
    const value: AppContextType = {
      activeCreators,
      loading,
      error,
      refetch,
    };
  
    return (
      <AppContext.Provider value={value}>
        {children}
      </AppContext.Provider>
    );
  }

  export default AppContextProvider;