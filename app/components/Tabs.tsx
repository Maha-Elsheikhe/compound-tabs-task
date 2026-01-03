import React, { useContext, useState } from "react";
import { TabsContext } from "../context/tabscontext";
import classNames from "classnames";

export type TabsContextType = {
  activeTab: string;
  setActiveTab: (value: string) => void;
};

type Props = {
  children: React.ReactNode;
  defaultValue?: string;
  size: string;
  position: string;
  color: string;
  centered: boolean;
};

const useTabsContext = () => {
  const context = useContext(TabsContext);
  if (!context)
    throw new Error("useTabsContext must be used with TabsContextProvider");
  return context;
};

function Tab({ children, defaultValue }: Props) {
  const [activeTab, setActiveTab] = useState<string>(defaultValue || "");

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </TabsContext.Provider>
  );
}

Tab.List = function TabsList({ children, position, centered }: Props) {
  return (
    <div
      className={classNames(
        `tabs-list flex bg-white border-b border-b-gray-400 text-red`,
        { "justify-center": centered },
        { "flex-col": position === "right" || position === "left" }
      )}
    >
      {children}
    </div>
  );
};

Tab.Trigger = function TabTrigger({
  children,
  value,
  color,
  size,
  activeColor,
}: {
  children: React.ReactNode;
  value: string;
  color: string;
  size: string;
  activeColor: string;
}) {
  const { activeTab, setActiveTab } = useTabsContext();
  return (
    <button
      onClick={() => setActiveTab(value)}
      className={classNames(
        "relative cursor-pointer p-3 bg-transparent transition-colors duration-200 ease-in-out ",
        {
          "active text-blue-600 font-bold": activeTab === value,
        },
        { "text-lg p-4": size === "medium" },
        { "text-xl p-5": size === "large" }
      )}
      style={{ color: activeTab === value ? activeColor : color }}
    >
      {children}
      <span
        className={`
          absolute bottom-0 left-0 h-0.5 bg-blue-500
          transition-all duration-200 ease-in-out
          ${activeTab === value ? "w-full origin-right" : "w-0"}
        `}
        style={{ backgroundColor: activeTab === value ? activeColor : color }}
      ></span>
    </button>
  );
};

Tab.Content = function TabContent({
  children,
  value,
}: {
  children: React.ReactNode;
  value: string;
}) {
  const { activeTab } = useTabsContext();

  if (activeTab !== value) return null;

  return <div className="tabs-content p-4">{children}</div>;
};

export default Tab;
