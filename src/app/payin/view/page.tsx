"use client";
import { usePopup } from "@/components/CustomPopup";
import { DataTable } from "@/components/ReusableTable";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
 
import { ColumnDef } from "@tanstack/react-table";
import axios from "axios";
import {
  ArrowUpDown,
  CheckCheck,
  CircleHelp,
  CircleX, 
} from "lucide-react";
 
import { useEffect, useState } from "react";

export type Payment = {
  id: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
  referenceId: string;
  orderNo: string; // Add this line
};
interface CustomMeta {
  className?: string;
}

type CustomColumnDef<T> = ColumnDef<T> & {
  meta?: CustomMeta;
};

const ViewTxnPayinAll = () => {
  const [data, setData] = useState([]);

  const { showPopup } = usePopup();

  const columns: CustomColumnDef<Payment>[] = [
    {
      id: "select",
      meta: {
        className: "sticky left-0 bg-gray-50 z-10",
      },
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },

    {
      accessorKey: "mid",
      header: "Merchant ID",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("mid")}</div>
      ),
      meta: {
        className: "sticky left-0 bg-gray-50 z-10 w-20",
      },
    },
    {
      accessorKey: "fullName",
      header: "Full Name",
      meta: {
        className: "sticky left-20 bg-gray-50 z-10",
      },
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("fullName")}</div>
      ),
    },
    // {
    //   accessorKey: "apiKey",
    //   header: "API Key",
    //   cell: ({ row }) => (
    //     <div className="capitalize">{row.getValue("apiKey")}</div>
    //   ),
    // },
    {
      accessorKey: "email",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Email
            <ArrowUpDown />
          </Button>
        );
      },
      cell: ({ row }) => (
        <div className="lowercase">{row.getValue("email")}</div>
      ),
    },
    {
      accessorKey: "mobileNo",
      header: "Mobile Number",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("mobileNo")}</div>
      ),
    },
    {
      accessorKey: "orderNo",
      header: "Order Number",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("orderNo")}</div>
      ),
    },
    {
      accessorKey: "txnId",
      header: "Transection Id",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("txnId")}</div>
      ),
    },
    // {
    //   accessorKey: "payoutStatus",
    //   header: "Payout Status",
    //   cell: ({ row }) => (
    //     <div className="capitalize flex gap-2 items-center">{row.getValue("payoutStatus")==="Approved"?<CheckCheck color={"green"}/>:row.getValue("payoutStatus")==="Rejected"?<CircleX className="text-xs" color={"red"}/>:<CircleHelp color="#fa9200" />}{row.getValue("payoutStatus")}</div>
    //   ),
    // },
    {
      accessorKey: "txnStatus",
      header: "Transection Status",
      cell: ({ row }) => (
        <div className="capitalize flex gap-2 items-center">
          {row.getValue("txnStatus") === "success" ? (
            <CheckCheck color={"green"} />
          ) : row.getValue("txnStatus") === "failed" ? (
            <CircleX className="text-xs" color={"red"} />
          ) : (
            <CircleHelp color="#fa9200" />
          )}
          {row.getValue("txnStatus")}
        </div>
      ),
    },

    {
      accessorKey: "amount",
      header: () => <div className="text-right">Amount </div>,
      cell: ({ row }) => {
        const amount = parseFloat(row.getValue("amount"));

        // Format the amount as a dollar amount
        const formatted = new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
        }).format(amount);

        return <div className="text-right font-medium">{formatted}</div>;
      },
    },
    {
      id: "actions",
      meta: {
        className: "sticky right-0 bg-gray-50 z-10",
      },
      enableHiding: false,
      cell: ({ row }) => {
        const merchant = row.original;

        return (
          <Button
            onClick={() => handleClick(merchant.orderNo)}
            className="text-sm"
          >
            Send Callback
          </Button>
        );
      },
    },
  ];

  const GetAllPaymentsByMid = async () => {
    // alert()
    try {
      const res = await axios.get(
        `https://api2.lincpay.in/LincPayUAT/uat/payin/getAllPayment`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (res?.data?.statusCode === 200) {
        setData(res?.data?.data);
      } else {
        console.log("object")
      }
    } catch (error: unknown) {
      console.error((error as Error).message);
    }
  };

  const handleClick = (orderNo: string) => {
    SendCallback(orderNo);
  };

  const SendCallback = async (orderNo: string) => {
    try {
      const res = await axios.post(
        `https://api2.lincpay.in//LincPayUAT/uat/payin/sendCallback`,
        {
          callbackUrl: "string",
          orderNo: orderNo,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (res.data.statusCode === 200) {
        showPopup({
          title: "Success",
          text: `Callback Sent Successfully.`,
          icon: "success",
          data: res.data.data,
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

  useEffect(() => {
    GetAllPaymentsByMid();
  }, []);

  return (
    // <div cls>
    <DataTable data={data} columns={columns} />
    // </div>
  );
};

export default ViewTxnPayinAll;
