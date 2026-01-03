"use client";

import Image from "next/image";
import Tab from "./components/Tabs";
import { AiFillApple } from "react-icons/ai";
import React, { useState } from "react";
import Button from "./components/Button";
import classNames from "classnames";

type TabItem = {
  key: string;
  label: string | React.ReactNode;
  disabled?: boolean;
  closable?: boolean;
  children: React.ReactNode;
};

export default function Home() {
  const items: TabItem[] = [
    {
      key: "1",
      label: (
        <span className="flex justify-center items-center gap-2">
          <AiFillApple className="text-2xl" />
          Tab
        </span>
      ),
      disabled: false,
      closable: false,
      children: `Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nulla, nam accusamus optio magni, accusantium modi dolor fugiat incidunt quis sint, error deleniti consectetur hic cupiditate voluptates assumenda inventore voluptatem aliquam.`,
    },
    ...new Array(5).fill(null).map((e, i) => {
      const number = String(i + 2);
      return {
        key: number,
        label: `Tab ${number}`,
        disabled: i === 5,
        closable: true,
        children: `Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nulla, nam accusamus optio magni, accusantium modi dolor fugiat incidunt quis sint, error deleniti consectetur hic cupiditate voluptates assumenda inventore voluptatem aliquam. ${number}`,
      };
    }),
  ];

  const [size, setSize] = useState<string>("small");
  const [position, setPosition] = useState<string>("top");
  const [centered, setCentered] = useState<boolean>(false);
  const [color, setColor] = useState<string>("");
  const [activeColor, setActiveColor] = useState<string>("");
  const [values, setValues] = useState({ position: "top", size: "small" });

  const handleSize = (e: React.MouseEvent<HTMLButtonElement>) => {
    setSize(e.currentTarget.value);
    setValues({ ...values, size: e.currentTarget.value });
  };

  const handlePosition = (e: React.MouseEvent<HTMLButtonElement>) => {
    setPosition(e.currentTarget.value);
    setValues({ ...values, position: e.currentTarget.value });
  };

  const handleCentred = (e: React.MouseEvent<HTMLButtonElement>) => {
    setCentered((prev) => !prev);
  };

  const handleColor = (e: React.ChangeEvent<HTMLInputElement>) => {
    setColor(e.target.value);
  };

  const handleActiveColor = (e: React.ChangeEvent<HTMLInputElement>) => {
    setActiveColor(e.target.value);
  };

  return (
    <div className=" p-4">
      <div className="w-[80%] m-auto">
        <div className="size flex gap-4 mt-3">
          <h1 className="text-2xl">Size:</h1>
          {["small", "medium", "large"].map((size) => (
            <Button
              key={size}
              value={size}
              onClick={handleSize}
              size={values.size}
            />
          ))}
        </div>
        <div className="position flex gap-4 mt-3">
          <h1 className="text-2xl">Position:</h1>
          {["top", "right", "bottom", "left"].map((position) => (
            <Button
              key={position}
              value={position}
              onClick={handlePosition}
              position={values.position}
            />
          ))}
        </div>
        <div className="centered flex gap-4 mt-3">
          <h1 className="text-2xl">Centred:</h1>
          <Button
            value={centered ? "Enable" : "Disable"}
            onClick={handleCentred}
          />
        </div>
        <div className="color flex gap-4 mt-3">
          <h1 className="text-2xl">Color:</h1>
          <input
            type="color"
            className="border-2 border-gray-300 cursor-pointer"
            onChange={handleColor}
          />
        </div>
        <div className="activeColor flex gap-4 mt-3">
          <h1 className="text-2xl">Active Color:</h1>
          <input
            type="color"
            className="border-2 border-gray-300 cursor-pointer"
            onChange={handleActiveColor}
          />
        </div>
      </div>

      <div
        className={classNames(
          "w-[80%] m-auto border border-gray-400 rounded mt-6",
          { "flex flex-col-reverse": position === "bottom" },
          { "flex flex-row": position === "right" },
          { "flex flex-row-reverse": position === "left" }
        )}
      >
        <Tab
          defaultValue={items[0].key}
          size={size}
          position={position}
          color={color}
          centered={centered}
        >
          <Tab.List
            size={size}
            position={position}
            color={color}
            centered={centered}
          >
            {items.map((item) => (
              <Tab.Trigger
                key={item.key}
                value={item.key}
                color={color}
                size={size}
                activeColor={ activeColor }
              >
                {item.label}
              </Tab.Trigger>
            ))}
          </Tab.List>
          {items.map((item) => (
            <Tab.Content key={item.key} value={item.key}>
              {item.children}
            </Tab.Content>
          ))}
        </Tab>
      </div>
    </div>
  );
}
