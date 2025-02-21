"use client";

import { Button } from "@/components/ui/button";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, ChangeEvent } from "react";
import { usePopup } from "@/components/CustomPopup";
import axios from "axios";

interface EncryptionData {
  mid: string;
  // balance: string;
  // maxLimit: string;
  callbackurl: string;
  companyName: string;
}

export default function MerchantOnboardPayin() {
  const { showPopup } = usePopup();
  const [data, setData] = useState<EncryptionData>({
    mid: "",
    // balance: "",
    // maxLimit: "",
    callbackurl: "",
    companyName: "",
  });

  const OnSubmit = async () => {
    console.log(data);
    // return;

    try {
      const res = await axios.post(
        "https://api2.lincpay.in/LincPayUAT/uat/payin/save",
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (res.data.statusCode === 200) {
        showPopup({
          title: "Success",
          text: "Merchant Onboarded Successfully.",
          icon: "success",
          data: res.data.data,
          confirmButtonText: "ok",
        });
        setData({
          mid: "",
          callbackurl: "",
          companyName: "",
        });
      } else if (res.data.statusCode === 306) {
        showPopup({
          title: "Error",
          text: "Failed to connect to the server. Please try again.",
          icon: "error",
          confirmButtonText: "ok",
        });
      } else {
        showPopup({
          title: "Error",
          text: "Failed to connect to the server. Please try again.",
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

  return (
    <div className="w-full max-w-4xl mx-auto md:p-0 ">
      <CardHeader>
        <CardTitle className="text-2xl">Merchant Onboard</CardTitle>
        <CardDescription>Fill the data below and submit.</CardDescription>
      </CardHeader>
      <CardContent>
        {/* Grid layout: one column on small screens and two columns on medium and larger screens */}
        <div className="grid grid-cols-1  md:grid-cols-2 gap-4 md:gap-4  ">
          <div>
            <Label htmlFor="mid">Merchant Id</Label>
            <Input
              type="text"
              name="mid"
              placeholder="Merchant Id"
              value={data.mid}
              onChange={handleDataChange}
            />
          </div>
          <div>
            <Label htmlFor="companyName">Company Name</Label>
            <Input
              type="text"
              name="companyName"
              placeholder="Company Name"
              value={data.companyName}
              onChange={handleDataChange}
            />
          </div>
          <div>
            <Label htmlFor="callbackurl">Callback URL</Label>
            <Input
              type="text"
              name="callbackurl"
              placeholder="Callback URL"
              value={data.callbackurl}
              onChange={handleDataChange}
            />
          </div>
          {/* <div>
            <Label htmlFor="maxLimit">Maximum Limit</Label>
            <Input
              type="text"
              name="maxLimit"
              placeholder="Maximum Limit"
              value={data.maxLimit}
              onChange={handleDataChange}
            />
          </div> */}
          {/* <div>
            <Label htmlFor="balance">Balance</Label>
            <Input
              type="text"
              name="balance"
              placeholder="Balance"
              value={data.balance}
              onChange={handleDataChange}
            />
          </div> */}

          {/* Make the submit button span across the entire row */}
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
