import { Button } from "@/components/ui/button";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";
// import axios from "axios";
// import Cookies from "js-cookie";
import { Country, CountryDropdown } from "@/components/contryDropDown";
import moment from "moment-timezone";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Save_Country_Time_Zone } from "@/lib/Constants";
import axios from "axios";
import Cookies from "js-cookie";
import { usePopup } from "@/components/CustomPopup";

// interface Department {
//   deptId: number;
//   deptName: string;
// }

const token = Cookies.get("access_token");

export default function ContrySelectForAdmin() {
  const [selectedCountry, setSelectedCountry] = useState<Country | undefined>(
    undefined
  );
  const { showPopup } = usePopup();
  const [timeZoneDropDown, setTimeZoneDropDown] = useState<string[]>([]);
  const [timeZone, setTimeZone] = useState<string>("");
  //   const [deptId, SetDeptId] = useState<string | null>(null);
  //   const [dropDownData, setDropDownData] = useState([]);

  //   const handleSelectChange = (value: string) => {
  //     SetDeptId(value);
  //   };

  //   const GetAllDepartments = async () => {
  //     try {
  //       const res = await axios.get(
  //         "https://api.godemo.in/SuperAdmin/departments/all",
  //         {
  //           headers: {
  //             Authentication: `Bearer ${token}`,
  //             "Content-Type": "application/json",
  //           },
  //         }
  //       );

  //       if (res?.data?.statusCode === 200) {
  //         setDropDownData(res?.data?.data);
  //       }
  //     } catch (error: unknown) {
  //       console.error((error as Error).message);
  //     }
  //   };

  //   useEffect(() => {
  //     GetAllDepartments();
  //   }, []);

  const handleCountryChange = (country: Country) => {
    console.log("Selected country:", country);
    setSelectedCountry(country);
    setTimeZone("");
  };
  const handleTimeZoneChange = (timeZone: string) => {
    setTimeZone(timeZone);
  };

  useEffect(() => {
    if (selectedCountry && selectedCountry.alpha2) {
      const zones = moment.tz.zonesForCountry(selectedCountry.alpha2 || ""); // Replace 'US' with any country code
      setTimeZoneDropDown(zones || ["Asiz/Kolkata"]);
      if (zones.length === 1) {
        handleTimeZoneChange(zones[0]);
      }
    }
  }, [selectedCountry]);

  const defaultCountryCode = "IND";

  const handleSave = async () => {
    if (selectedCountry === undefined) {
      console.log(selectedCountry);
      showPopup({
        title: "Failed",
        text: "select Country first",
        icon: "error",
        confirmButtonText: "ok",
      });
      return;
    }
    try {
      const res = await axios.post(
        Save_Country_Time_Zone,
        {
          countryName: selectedCountry.name,
          timeZone: timeZone,
        },

        {
          headers: {
            Authentication: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (res?.data?.statusCode === 200) {
        showPopup({
          title: "Success",
          text: "Country and Time-Zone Saved Successfully!",
          icon: "success",
          confirmButtonText: "ok",
        });
      } else {
        showPopup({
          title: "Failed",
          text: "Failed to Save Country and Time-Zone.",
          icon: "error",
          confirmButtonText: "ok",
        });
      }
    } catch (error: unknown) {
      console.error((error as Error).message);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto md:p-0 ">
      <CardHeader>
        <CardTitle className="text-2xl">Select Country </CardTitle>
        <div className="flex items-center justify-between">
          <CardDescription>Fill the data below and submit.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1  md:grid-cols-2 gap-4 md:gap-4  ">
          {/* <div>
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
          </div>  */}
          <div>
            <Label htmlFor="slab">Country</Label>
            <CountryDropdown
              defaultValue={defaultCountryCode}
              onChange={handleCountryChange}
              placeholder="Choose your country"
            />
          </div>
          <div>
            <Label htmlFor="department">Time-Zone</Label>
            <Select onValueChange={handleTimeZoneChange} value={timeZone || ""}>
              <SelectTrigger>
                {timeZone != "" ? (
                  <SelectValue />
                ) : (
                  <span className="text-gray-500">Select Time-Zone</span>
                )}
              </SelectTrigger>
              <SelectContent>
                {timeZoneDropDown.map((item: string, i: number) => (
                  <SelectItem key={i + 1} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className=" flex justify-end">
          <Button className="col-span-2  mt-4 self-center" onClick={handleSave}>
            Submit
          </Button>
        </div>
      </CardContent>
    </div>
  );
}
