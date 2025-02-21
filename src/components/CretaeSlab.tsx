import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useState } from "react";

type Slab = {
  deptId: number;
  deptName: string;

  slabId: number;

  startRange: number;

  endRange: number;

  portalCharge: number;

  gstAmmount: number;

  gst: number;

  totalAmmount: number;
};

export function CreateSlab({
  dropDownData,
  onSubmit,
  error,
  className,
}: {
  dropDownData: Array<{ deptId: number; deptName: string }>;
  onSubmit: (newSlab: Slab) => void;
  error: string;
  className?: string;
}) {
  const [newSlab, setNewSlab] = useState<Slab>({
    deptId: 0,
    deptName: "",
    slabId: 0,
    startRange: 0,
    endRange: 0,
    portalCharge: 0,
    gstAmmount: 0,
    gst: 0,
    totalAmmount: 0,
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    onSubmit(newSlab); // Pass the form data to the parent
  };

  const handleSelectChange = (value: string) => {
    setNewSlab((prevState) => ({
      ...prevState,
      ["deptId"]: Number(value.trim()),
    })); // Update the state when department is selected
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    console.log(e.target.value, name);
    setNewSlab((prevState) => ({ ...prevState, [name]: value.trim() }));
  };

  return (
    <form className={cn("grid gap-4", className)} onSubmit={handleSubmit}>
      <div className="grid gap-2">
        <Label htmlFor="department">Department</Label>
        <Select
          onValueChange={handleSelectChange}
          value={newSlab?.deptId.toString()}
        >
          <SelectTrigger id="mid" className="">
            <SelectValue placeholder="Select Department" />
          </SelectTrigger>
          <SelectContent>
            {dropDownData.map((item) => (
              <SelectItem key={item.deptId} value={item.deptId.toString()}>
                {item.deptName} ({item.deptId})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="startRange">Start Range</Label>
        <Input
          id="startRange"
          name="startRange"
          type="text"
          placeholder="Enter start range"
          value={newSlab.startRange}
          onChange={handleChange}
          required
        />
        <span className="text-xs">
          Ex:- Enter a range (100-200), with the end value greater than the
          start value
        </span>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="endRange">End Range</Label>
        <Input
          id="endRange"
          name="endRange"
          type="text"
          placeholder="Entere End range"
          value={newSlab.endRange}
          onChange={handleChange}
          required
        />
        <span className="text-xs">
          Ex:- Enter a range (100-200), with the end value greater than the
          start value
        </span>
      </div>
      {error ? <span className="text-xs text-red-500">{error}</span> : null}
      <Button type="submit" className="mt-2">
        Submit
      </Button>
    </form>
  );
}
