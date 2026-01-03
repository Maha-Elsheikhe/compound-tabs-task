import { createContext } from "react";
import { TabsContextType } from "../components/Tabs";

export const TabsContext = createContext<TabsContextType | undefined>(undefined);
