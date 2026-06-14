"use client";

import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

type FolderColor = "blue" | "black" | "grey" | "yellow" | "orange" | "red";
type FolderSize = "sm" | "md" | "lg";

type FolderProps = {
  color?: FolderColor;
  size?: FolderSize;
  label?: string;
  className?: string;
};

const sizeMap: Record<
  FolderSize,
  {
    container: string;
    tabLeft: string;
    tabRight: string;
    tabBridge: string;
    flapBody: string;
    papers: string;
    paperOffset: string;
    paperH: string;
    paperContent: string;
    label: string;
    hoverY: number;
    hoverBackY: number;
  }
> = {
  sm: {
    container: "size-24 rounded-[24px]",
    tabLeft: "w-9 h-3 rounded-tl-lg",
    tabRight: "w-2 h-3 rounded-tr-[24px]",
    tabBridge: "w-2 h-2",
    flapBody: "h-9",
    papers: "inset-x-5 top-2",
    paperOffset: "top-1",
    paperH: "h-16",
    paperContent: "pt-2.5 px-2.5 space-y-1",
    label: "bottom-2 left-2 text-[9px] py-0.5 px-1.5",
    hoverY: -3,
    hoverBackY: -4,
  },
  md: {
    container: "size-32 rounded-[32px]",
    tabLeft: "w-12 h-4 rounded-tl-lg",
    tabRight: "w-2.5 h-4 rounded-tr-[32px]",
    tabBridge: "w-2.5 h-2.5",
    flapBody: "h-12",
    papers: "inset-x-6 top-3",
    paperOffset: "top-1.5",
    paperH: "h-24",
    paperContent: "pt-3 px-3 space-y-1",
    label: "bottom-3 left-3 text-[10px] py-0.5 px-1.5",
    hoverY: -3,
    hoverBackY: -5,
  },
  lg: {
    container: "size-40 rounded-[40px]",
    tabLeft: "w-16 h-5.5 rounded-tl-xl",
    tabRight: "w-3.25 h-5.5 rounded-tr-[40px]",
    tabBridge: "w-3.25 h-3.25",
    flapBody: "h-16",
    papers: "inset-x-8 top-4",
    paperOffset: "top-2",
    paperH: "h-30",
    paperContent: "pt-4 px-4 space-y-1.5",
    label: "bottom-4 left-4 text-xs py-1 px-2",
    hoverY: -4,
    hoverBackY: -6,
  },
};

const colorMap: Record<
  FolderColor,
  {
    folder: string;
    flap: string;
    paperBack: string;
    paperFront: string;
    paperLine: string;
    paperBorder: string;
    labelBg: string;
    folderBorder: string;
  }
> = {
  blue: {
    folder: "from-blue-500 to-blue-600",
    flap: "bg-blue-500",
    paperBack: "bg-blue-100",
    paperFront: "bg-white",
    paperLine: "bg-blue-200",
    paperBorder: "border-blue-100",
    labelBg: "bg-blue-700",
    folderBorder: "border-blue-400/30",
  },
  black: {
    folder: "from-neutral-700 to-neutral-900",
    flap: "bg-neutral-800",
    paperBack: "bg-neutral-300",
    paperFront: "bg-white",
    paperLine: "bg-neutral-200",
    paperBorder: "border-neutral-400",
    labelBg: "bg-neutral-900",
    folderBorder: "border-white/10",
  },
  yellow: {
    folder: "from-yellow-500 to-yellow-600",
    flap: "bg-yellow-500",
    paperBack: "bg-yellow-100",
    paperFront: "bg-white",
    paperLine: "bg-yellow-200",
    paperBorder: "border-yellow-100",
    labelBg: "bg-yellow-700",
    folderBorder: "border-yellow-500/30",
  },
  orange: {
    folder: "from-orange-500 to-orange-600",
    flap: "bg-orange-500",
    paperBack: "bg-orange-100",
    paperFront: "bg-white",
    paperLine: "bg-orange-200",
    paperBorder: "border-orange-150",
    labelBg: "bg-orange-700",
    folderBorder: "border-orange-400/30",
  },
  red: {
    folder: "from-red-500 to-red-700",
    flap: "bg-red-500",
    paperBack: "bg-red-100",
    paperFront: "bg-white",
    paperLine: "bg-red-200",
    paperBorder: "border-red-150",
    labelBg: "bg-red-800",
    folderBorder: "border-red-400/30",
  },
  grey: {
    folder: "from-gray-500 to-gray-600",
    flap: "bg-gray-500",
    paperBack: "bg-gray-200",
    paperFront: "bg-white",
    paperLine: "bg-gray-300",
    paperBorder: "border-gray-200",
    labelBg: "bg-gray-700",
    folderBorder: "border-gray-400/40",
  },
};

const spring = { type: "spring", stiffness: 300, damping: 22 } as const;

export const Folder = ({
  color = "blue",
  size = "lg",
  label,
  className,
}: FolderProps) => {
  const c = colorMap[color] || colorMap["blue"];
  const s = sizeMap[size] || sizeMap["lg"];

  return (
    <motion.div
      aria-label="Folder"
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={{ rest: {}, hover: {} }}
      className={cn(
        "relative cursor-pointer overflow-hidden border-t bg-gradient-to-b shadow-sm",
        s.container,
        c.folder,
        c.folderBorder,
        className
      )}
    >
      {/* Front flap */}
      <div className="absolute right-0 bottom-0 left-0 z-20">
        <div className="flex items-end">
          <div className={cn(s.tabLeft, c.flap)} />
          <div className={cn(s.tabRight, c.flap)} />
          <div
            className={cn(
              s.tabBridge,
              "mask-[radial-gradient(200%_200%_at_100%_0%,transparent_50%,black_50%)]",
              c.flap
            )}
          />
        </div>
        <div
          className={cn(s.flapBody, "rounded-tr-xl", c.flap)}
        />
      </div>

      {/* Papers */}
      <div className={cn("absolute z-10", s.papers)}>
        {/* Back paper — fans right */}
        <motion.div
          variants={{
            rest: { rotate: 4, y: 0, transition: spring },
            hover: { rotate: 6, y: s.hoverBackY, transition: spring },
          }}
          style={{ originY: 1 }}
          className={cn(
            "absolute inset-x-0 rounded-2xl",
            s.paperOffset,
            s.paperH,
            c.paperBack
          )}
        />
        {/* Back paper — fans left */}
        <motion.div
          variants={{
            rest: { rotate: -4, y: 0, transition: spring },
            hover: { rotate: -6, y: s.hoverBackY, transition: spring },
          }}
          style={{ originY: 1 }}
          className={cn(
            "absolute inset-x-0 rounded-2xl",
            s.paperOffset,
            s.paperH,
            c.paperBack
          )}
        />
        {/* Front paper — lifts straight up */}
        <motion.div
          variants={{
            rest: { y: 0, transition: spring },
            hover: { y: s.hoverY, transition: spring },
          }}
          className={cn(
            "absolute inset-x-0 top-0 rounded-xl border-t",
            s.paperH,
            c.paperFront,
            c.paperBorder
          )}
        >
          <div className={s.paperContent}>
            <div className={cn("h-1 w-3/4 rounded-full", c.paperLine)} />
            <div className={cn("h-1 w-1/2 rounded-full", c.paperLine)} />
            <div className={cn("h-1 w-2/3 rounded-full", c.paperLine)} />
          </div>
        </motion.div>
      </div>

      {/* Label */}
      {label && (
        <div className={cn("absolute z-20 rounded-full shadow-sm", s.label, c.labelBg)}>
          <span className="font-semibold text-white">{label}</span>
        </div>
      )}
    </motion.div>
  );
};

export default Folder;
