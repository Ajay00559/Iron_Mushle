import { Button } from "@/components/ui/button";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useState, ChangeEvent, useEffect } from "react";
import { usePopup } from "@/components/CustomPopup";
import axios from "axios";
import Cookies from "js-cookie";
import {
  Get_All_Dept,
  Get_All_Slab,
  Save_Slabs_With_Range,
  Update_Slab,
} from "@/lib/Constants";
import { DrawerDialog } from "@/components/DialogAndDrawer";
import { CirclePlus } from "lucide-react";
import { ToolTip } from "@/components/toolTip";
import { CreateSlab } from "@/components/CretaeSlab";
import { useApiServices } from "@/hooks/api-services";

interface Department {
  deptId: number;
  deptName: string;
}

interface Slab {
  deptId: number;
  deptName: string;
  slabId: number;
  startRange: number;
  endRange: number;
  portalCharge: number;
  gstAmmount: number;
  gst: number;
  totalAmmount: number;
}

const token = Cookies.get("access_token");

export default function Slab() {
  const { showPopup } = usePopup();
  const [data, setData] = useState<Slab>({
    deptId: 0,
    deptName: "",
    startRange: 0,
    endRange: 0,
    portalCharge: 0,
    gstAmmount: 0,
    gst: 0,
    totalAmmount: 0,
    slabId: 0,
  });
  const [dropDownData, setDropDownData] = useState<Department[]>([]);
  const [deptId, SetDeptId] = useState<string | null>(null);
  const [slabId, setSlabId] = useState<string | null>(null);
  const [slabs, setSlabs] = useState<Slab[]>([]);
  const [editOn, setEditOn] = useState(false);
  const [filteredSlabs, setFilteredSlabs] = useState<Slab[]>([]);
  const [overLapError, setOverlapError] = useState<string>("");

  const { get } = useApiServices();

  const GetAllDepartments = async () => {
    try {
      const res = await get<{ message: string; statusCode: number; data: [] }>(
        Get_All_Dept
      );

      if (res?.statusCode === 200) {
        setDropDownData(res?.data);
      }
    } catch (error: unknown) {
      console.error((error as Error).message);
    }
  };

  const fetchSlabs = async () => {
    try {
      const response = await get<{ message: string; statusCode: number; data: [] }>(Get_All_Slab);

      if (response?.statusCode === 200) {
        const data = response?.data;
        const formattedSlabs = data.map((slab: Slab) => ({
          value: `${slab.startRange} to ${slab.endRange}`,
          label: `${slab.startRange} to ${slab.endRange}`,
          ...slab,
        }));
        setSlabs(formattedSlabs);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const Maindata: Partial<Slab> = {
    deptId: 0,
    deptName: "",
    startRange: 0,
    endRange: 0,
    portalCharge: 0,
    gstAmmount: 0,
    gst: 0,
    totalAmmount: 0,
    slabId: 0,
  };

  const slabCheck = (deptId: string) => {
    const filtered = slabs.filter(
      (slab: Slab) => slab.deptId === parseInt(deptId)
    );
    setFilteredSlabs(filtered);
    setSlabId(null);
    setData({
      deptId: (Maindata as Slab).deptId,
      deptName: (Maindata as Slab).deptName,
      startRange: (Maindata as Slab).startRange,
      endRange: (Maindata as Slab).endRange,
      portalCharge: (Maindata as Slab).portalCharge,
      gstAmmount: (Maindata as Slab).gstAmmount,
      gst: (Maindata as Slab).gst,
      totalAmmount: (Maindata as Slab).totalAmmount,
      slabId: (Maindata as Slab).slabId,
    });
  };

  useEffect(() => {
    GetAllDepartments();
    fetchSlabs();
  }, []);

  const OnSubmit = async () => {
    const slab = filteredSlabs.find(
      (item) => item.slabId === parseInt(slabId || "", 10)
    );
    if (!slab) {
      showPopup({
        title: "Error",
        text: "Please select a valid slab.",
        icon: "error",
        confirmButtonText: "ok",
      });
      return;
    }

    try {
      const res = await axios.put(Update_Slab, data, {
        headers: {
          "Content-Type": "application/json",
          Authentication: `Bearer ${token}`,
        },
      });

      if (res.data.statusCode === 200) {
        showPopup({
          title: "Success",
          text: "Slab created successfully.",
          icon: "success",
          confirmButtonText: "ok",
        });
        setData({
          deptId: 0,
          deptName: "",
          startRange: 0,
          endRange: 0,
          portalCharge: 0,
          gstAmmount: 0,
          gst: 0,
          totalAmmount: 0,
          slabId: 0,
        });
        setSlabId(null);
        SetDeptId(null);
      } else {
        showPopup({
          title: "Error",
          text: "Failed to create slab.",
          icon: "error",
          confirmButtonText: "ok",
        });
      }
    } catch (error: unknown) {
      console.error((error as Error).message);
      showPopup({
        title: "Error",
        text: "Failed to connect to the server. Please try again.",
        icon: "error",
        confirmButtonText: "ok",
      });
    }
  };

  const handleDataChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setData((prevState) => ({ ...prevState, [name]: value.trim() }));
  };

  const handleSelectChange = (value: string) => {
    SetDeptId(value);
    slabCheck(value);
    setData({
      deptId: 0,
      deptName: "",
      startRange: 0,
      endRange: 0,
      portalCharge: 0,
      gstAmmount: 0,
      gst: 0,
      totalAmmount: 0,
      slabId: 0,
    });
  };

  const handleSlabChange = (value: string) => {
    setSlabId(value);
    const selectedData = filteredSlabs.find(
      (item: Slab) => item.slabId === parseInt(value, 10)
    );
    if (selectedData) {
      setData({
        deptId: selectedData.deptId,
        deptName: selectedData.deptName,
        startRange: selectedData.startRange,
        endRange: selectedData.endRange,
        gstAmmount: selectedData.gstAmmount,
        gst: selectedData.gst,
        totalAmmount: selectedData.totalAmmount,
        slabId: selectedData.slabId,
        portalCharge: Number(selectedData.portalCharge),
      });
    }
  };

  const checkForOverlappingRanges = (newSlab: Slab, existingSlabs: Slab[]) => {
    return existingSlabs.some(
      (slab) =>
        newSlab.startRange < slab.endRange && newSlab.endRange > slab.startRange
    );
  };

  const handleSave = async (newSlab: Slab) => {
    setOverlapError("");
    if (!newSlab.startRange || !newSlab.endRange || !newSlab.deptId) {
      showPopup({
        title: "Error",
        text: "Start range, End range, and Department ID are required!",
        icon: "error",
        confirmButtonText: "ok",
      });
      return;
    }

    if (isNaN(newSlab.startRange) || isNaN(newSlab.endRange)) {
      showPopup({
        title: "Error",
        text: "Start range, End range must be numbers",
        icon: "error",
        confirmButtonText: "ok",
      });
      return;
    }

    if (
      parseInt(newSlab.startRange.toString(), 10) >=
      parseInt(newSlab.endRange.toString(), 10)
    ) {
      showPopup({
        title: "Error",
        text: "Start range must be less than End range.",
        icon: "error",
        confirmButtonText: "ok",
      });
      return;
    }

    const rangeExists = filteredSlabs.some(
      (slab) =>
        slab.deptId === parseInt(newSlab.deptId.toString(), 10) &&
        ((parseInt(newSlab?.startRange.toString(), 10) >= slab?.startRange &&
          parseInt(newSlab?.startRange.toString(), 10) <= slab?.endRange) ||
          (parseInt(newSlab?.endRange.toString(), 10) >= slab?.startRange &&
            parseInt(newSlab?.endRange.toString(), 10) <= slab?.endRange))
    );

    if (rangeExists) {
      showPopup({
        title: "Error",
        text: "The slab range already exists. Please adjust the range.",
        icon: "error",
        confirmButtonText: "ok",
      });
      return;
    }

    if (checkForOverlappingRanges(newSlab, filteredSlabs)) {
      setOverlapError(
        "The slab ranges overlap with existing slabs. Please adjust the range."
      );
      return;
    }

    const payload = {
      deptId: parseInt(newSlab.deptId.toString(), 10),
      //   deptName: newSlab.deptName,
      slabs: [
        {
          endRange: parseInt(newSlab.endRange.toString(), 10),
          startRange: parseInt(newSlab.startRange.toString(), 10),
        },
      ],
    };

    try {
      const response = await axios.post(`${Save_Slabs_With_Range}`, payload, {
        headers: {
          Authentication: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (response?.data?.statusCode === 200) {
        showPopup({
          title: "Success",
          text: "Slab created successfully!",
          icon: "success",
          confirmButtonText: "OK",
        });
      } else if (response?.data?.statusCode === 409) {
        showPopup({
          title: "Error",
          text: response?.data?.message,
          icon: "error",
          confirmButtonText: "OK",
        });
      } else {
        showPopup({
          title: "Error",
          text: response?.data?.message,
          icon: "error",
          confirmButtonText: "OK",
        });
      }
    } catch (error) {
      console.log(error);
      showPopup({
        title: "Error",
        text: "something went wrong",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto md:p-0 ">
      <CardHeader>
        <CardTitle className="text-2xl">Manage Slab</CardTitle>
        <div className="flex items-center justify-between">
          <CardDescription>Fill the data below and submit.</CardDescription>
          <ToolTip text="Create Slab">
            <CirclePlus size={22} onClick={() => setEditOn(true)} />
          </ToolTip>
        </div>
        <DrawerDialog
          isOpen={editOn}
          onOpenChange={setEditOn}
          title="Create Slab"
          description="Fill the details, Click save when you're done."
        >
          <CreateSlab
            dropDownData={dropDownData}
            onSubmit={handleSave}
            error={overLapError}
          />
        </DrawerDialog>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1  md:grid-cols-2 gap-4 md:gap-4  ">
          <div>
            <Label htmlFor="department">Department</Label>
            <Select onValueChange={handleSelectChange} value={deptId || ""}>
              <SelectTrigger>
                {deptId ? (
                  <SelectValue />
                ) : (
                  <span className="text-gray-500">Select Department</span>
                )}
              </SelectTrigger>
              <SelectContent>
                {dropDownData.map((item: Department) => (
                  <SelectItem key={item.deptId} value={item.deptId.toString()}>
                    {item.deptId} :- {item.deptName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="slab">Slab</Label>
            <Select onValueChange={handleSlabChange} value={slabId || ""}>
              <SelectTrigger id="slab" className="">
                {slabId ? (
                  <SelectValue />
                ) : (
                  <span className="text-gray-500">Select Slab</span>
                )}
              </SelectTrigger>
              <SelectContent>
                {filteredSlabs.map((item: Slab) => (
                  <SelectItem key={item.deptId} value={item.slabId.toString()}>
                    {item.startRange} - {item.endRange}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="callBackUrl">Portal charge</Label>
            <Input
              type="number"
              name="portalCharge"
              placeholder="Enter Portal Charge"
              value={data.portalCharge}
              onChange={handleDataChange}
            />
          </div>
          <div>
            <Label htmlFor="gst">GST %</Label>
            <Input
              type="number"
              name="gst"
              placeholder="Enter GST Percentage"
              value={data.gst}
              onChange={handleDataChange}
            />
          </div>
          <div>
            <Label htmlFor="balance">GST Amount</Label>
            <Input
              readOnly
              type="number"
              name="gstAmmount"
              placeholder="Enter GST Amount"
              value={data.gstAmmount}
              onChange={handleDataChange}
            />
          </div>
          <div>
            <Label htmlFor="balance">Total Amount</Label>
            <Input
              readOnly
              type="number"
              name="amount"
              placeholder="Enter Total Amount"
              value={data.totalAmmount}
              onChange={handleDataChange}
            />
          </div>
        </div>
        <div className=" flex justify-end">
          <Button className="col-span-2  mt-4 self-center" onClick={OnSubmit}>
            Submit
          </Button>
        </div>
      </CardContent>
    </div>
  );
}
