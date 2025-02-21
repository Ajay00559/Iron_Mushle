 
import  { createContext, useContext, useState, ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import { Input } from "@/components/ui/input"; // Assuming you have an Input component

interface PopupOptions {
  title: string;
  text: string;
  icon?: "success" | "error" | "warning" | "info";
  data?: object;
  remark?: string; // Optional remark property
  confirmButtonText?: string;
  cancelButtonText?: string;
  onConfirm?: (remark: string | undefined) => void; // Passing remark as an argument
  onCancel?: () => void;
}

const PopupContext = createContext<{
  showPopup: (options: PopupOptions) => void;
  closePopup: () => void;
} | null>(null);

export function PopupProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [popupOptions, setPopupOptions] = useState<PopupOptions | null>(null);
  const [remark, setRemark] = useState<string>("");

  const showPopup = (options: PopupOptions) => {
    setPopupOptions(options);
    setIsOpen(true);
    if (options.remark) {
      setRemark(options.remark); // Set initial remark value if available
    }
  };

  const closePopup = () => {
    setIsOpen(false);
    setPopupOptions(null);
    setRemark(""); // Reset remark state
  };

  return (
    <PopupContext.Provider value={{ showPopup, closePopup }}>
      {children}
      {isOpen && popupOptions && (
        <Dialog open={isOpen} onOpenChange={closePopup}>
          <DialogContent>
            <div className="flex">
              <DialogHeader>
                {popupOptions.icon && (
                  <div className="flex items-center space-x-3">
                    {popupOptions.icon === "success" && (
                      <CheckCircle className="text-green-500 h-8 w-8" />
                    )}
                    {popupOptions.icon === "error" && (
                      <XCircle className="text-red-500 h-8 w-8" />
                    )}
                    {popupOptions.icon === "warning" && (
                      <AlertTriangle className="text-yellow-500 h-8 w-8" />
                    )}
                    <DialogTitle className="text-2xl font-normal">
                      {popupOptions.title}
                    </DialogTitle>
                  </div>
                )}
                {!popupOptions.icon && (
                  <DialogTitle className="text-xl font-bold text-center">
                    {popupOptions.title}
                  </DialogTitle>
                )}
                <DialogDescription className="text-gray-600 text-md text-center">
                  {popupOptions.text}
                </DialogDescription>
              </DialogHeader>
            </div>

            {/* If remark is passed, render the input */}
            {popupOptions.remark && (
              <div className="mt-4">
                <label htmlFor="remark" className="block mb-2 text-sm text-gray-600">
                  Enter your remark:
                </label>
                <Input
                  id="remark"
                  type="text"
                  value={remark}
                  onChange={(e) => setRemark(e.target.value)}
                  placeholder="Type your remark here"
                  required
                />
              </div>
            )}

            <DialogFooter className="flex justify-end space-x-8 mt-4">
              {popupOptions.cancelButtonText && (
                <Button
                  variant="secondary"
                  onClick={() => {
                    popupOptions.onCancel?.();
                    closePopup(); // Close the dialog when cancel is clicked
                  }}
                >
                  {popupOptions.cancelButtonText}
                </Button>
              )}
              {popupOptions.confirmButtonText && (
                <Button
                  onClick={() => {
                    popupOptions.onConfirm?.(remark); // Pass the remark value when confirm is clicked
                    closePopup(); // Close the dialog
                  }}
                >
                  {popupOptions.confirmButtonText}
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </PopupContext.Provider>
  );
}

export function usePopup() {
  const context = useContext(PopupContext);
  if (!context) {
    throw new Error("usePopup must be used within a PopupProvider");
  }
  return context;
}
