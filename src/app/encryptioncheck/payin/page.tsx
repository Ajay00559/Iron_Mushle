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
import axios from "axios";
import {  useState, ChangeEvent } from "react";
import { usePopup } from "@/components/CustomPopup";
import { Textarea } from "@/components/ui/textarea";

interface EncryptionData {
  mid: string;
  enckey: string;
  payload: string;
}

export default function EncryptionCheckPayin() {
  const { showPopup } = usePopup();
  const [data, setData] = useState<EncryptionData>({
    mid: "",
    enckey: "",
    payload: "",
  });

  const CheckEncryption = async () => {
    try {
      const res = await axios.post(
        "https://api2.lincpay.in/MerchantAdminPanel/merchant/payin/checkdecryption",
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
          text: "Your encryption is correct.",
          icon: "success",
          data: res.data.data,
          confirmButtonText: "ok",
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

  const handleDataChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData((prevState) => ({ ...prevState, [name]: value.trim() }));
  };

  // useEffect(() => {
  //   console.log(data);
  // }, [data]);

  return (
    // <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        {/* <Card> */}
          <CardHeader>
            <CardTitle className="text-2xl">Payin Encryption Testing</CardTitle>
            <CardDescription>
              Fill the data below then submit for test.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid w-full gap-2">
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
                <Label htmlFor="enckey">Encryption Key</Label>
                <Input
                  type="text"
                  name="enckey"
                  placeholder="Secret Key"
                  value={data.enckey}
                  onChange={handleDataChange}
                />
              </div>
              <div>
                <Label htmlFor="payload">Payload</Label>
                <Textarea
                  placeholder="Encrypted Data"
                  name="payload"
                  value={data.payload}
                  onChange={handleDataChange}
                />
              </div>

              <Button
                className="bg-teal-500 hover:bg-teal-600"
                onClick={CheckEncryption}
              >
                Submit
              </Button>
            </div>
          </CardContent>
        {/* </Card> */}
      </div>
    // </div>
  );
}
