"use client";
import {
  cloneElement,
  createContext,
  ReactElement,
  useContext,
  useState,
  FC,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useOutsideClick } from "../hooks/useOutsideClick";
import { IconButton } from "./IconButton";

interface SideDrawerContextType {
  openName: string;
  close: () => void;
  open: Dispatch<SetStateAction<string>>;
}

const SideDrawerContext = createContext<SideDrawerContextType | undefined>(undefined);

interface SideDrawerProps {
  children: ReactNode;
  onClose?: () => void;
}

interface OpenProps {
  children: ReactElement<{ onClick?: () => void }>;
  name: string;
}

interface WindowProps {
  children: ReactElement<{ onCloseModal?: () => void }>;
  name: string;
  openPosition: string;
}
interface CloseProps {
  children?: React.ReactNode;
}

interface SideDrawerComponent extends FC<SideDrawerProps> {
  Open: FC<OpenProps>;
  Window: FC<WindowProps>;
  Close: FC<CloseProps>;
}

const SideDrawer: SideDrawerComponent = ({
  children,
  onClose = () => {},
}: SideDrawerProps) => {
  const [openName, setOpenName] = useState("");
  const close = () => {
    onClose();
    setOpenName("");
  };
  const open = setOpenName;
  return (
    <SideDrawerContext.Provider value={{ openName, close, open }}>
      {children}
    </SideDrawerContext.Provider>
  );
};

const Open: FC<OpenProps> = ({ children, name }) => {
  const context = useContext(SideDrawerContext);
  return (
    <span className="cursor-pointer">
      {cloneElement(children, { onClick: () => context?.open(name) })}
    </span>
  );
};

const Window: FC<WindowProps> = ({ children, name, openPosition = "left" }) => {
  const context = useContext(SideDrawerContext);
  const ref = useOutsideClick(context?.close);

  if (name !== context?.openName) return null;
  return (
    <div className="fixed top-0 left-0 w-[100%] h-full bg-backdrop z-[1000]">
      <div
        ref={ref}
        className={`
        ${openPosition === "left" ? "w-[80%] h-full fixed left-0 top-0" : ""}
        ${openPosition === "right" ? "w-[80%] h-full fixed right-0 top-0" : ""}
        ${openPosition === "top" ? " w-full fixed top-0 left-0" : ""}
        ${openPosition === "bottom" ? "h-[50%] w-full fixed bottom-0 left-0" : ""}
      `}
      >
        {children}
      </div>
    </div>
  );
};

const Close: FC<CloseProps> = ({ children }: { children?: React.ReactNode }) => {
  const context = useContext(SideDrawerContext);

  return (
    <>
      {children ? (
        <span onClick={() => context?.close()}>{children}</span>
      ) : (
        <IconButton onClick={() => context?.close()}>
          <XMarkIcon className="size-4" />
        </IconButton>
      )}
    </>
  );
};

SideDrawer.Open = Open;
SideDrawer.Window = Window;
SideDrawer.Close = Close;

export { SideDrawer };

export function useSideDrawer() {
  const context = useContext(SideDrawerContext);
  if (!context) throw new Error("useSideDrawer must be used within a SideDrawer");

  return context;
}
