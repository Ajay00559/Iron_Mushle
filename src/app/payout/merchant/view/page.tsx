"use client";
import { usePopup } from "@/components/CustomPopup";
import { DataTable } from "@/components/ReusableTable";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  DropdownMenuContent,
  DropdownMenuSeparator,
} from "@radix-ui/react-dropdown-menu";
import { ColumnDef } from "@tanstack/react-table";
import axios from "axios";
import { ArrowUpDown, ArrowUpRight, MoreHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export type Payment = {
  id: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
  mid: string;
  active: boolean;
  approved: boolean;
};

const MerchantViewPayout = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);

  const { showPopup } = usePopup();

  const columns: ColumnDef<Payment>[] = [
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
        className: "sticky left-0 bg-gray-50 z-10",
      },
    },
    {
      accessorKey: "companyName",
      header: "Company Name",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("companyName")}</div>
      ),
    },
    {
      accessorKey: "apiKey",
      header: "API Key",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("apiKey")}</div>
      ),
    },
    {
      accessorKey: "secretKey",
      header: "Secret Key",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("secretKey")}</div>
      ),
    },
    {
      accessorKey: "maxLimit",
      header: "Maximum Limit",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("maxLimit")}</div>
      ),
    },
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
      accessorKey: "balance",
      header: () => <div className="text-right">Balance </div>,
      cell: ({ row }) => {
        const amount = parseFloat(row.getValue("balance"));

        // Format the amount as a dollar amount
        const formatted = new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
        }).format(amount);

        return <div className="text-right font-medium">{formatted}</div>;
      },
    },
    {
      accessorKey: "payoutTxn",
      header: () => <div className="text-right"> </div>,
      cell: ({ row }) => {
        return (
          <Button
            className="text-right font-medium flex flex-1 items-center"
            onClick={() => handleRedirect(row.original.mid, "payout")}
          >
            Payouts <ArrowUpRight />
          </Button>
        );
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
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-gray-50 z-40">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() =>
                  handleClick(
                    merchant.mid,
                    !merchant.active ? "active" : "deActive"
                  )
                }
              >
                {!merchant.active ? "Activate" : "Deactivate"}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {!merchant.approved ? (
                <DropdownMenuItem
                  onClick={() => handleClick(merchant.mid, "isApproved")}
                >
                  Approve
                </DropdownMenuItem>
              ) : null}
              <DropdownMenuItem
                onClick={() => handleClick(merchant.mid, "delete")}
              >
                Delete
              </DropdownMenuItem>
              {/* <DropdownMenuItem>View payment details</DropdownMenuItem> */}
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const handleRedirect = (mid: string, type: string) => {
    // alert(mid);
    // const redirectWithQuery = () => {
    if (type === "payout") {
      navigate(`/payout/view/${mid}`);
    } else {
      navigate(`/payin/view/${mid}`);
    }
    // };
  };

  const GetAllMerchant = async () => {
    try {
      const res = await axios.get(
        "https://api2.lincpay.in/LincPayUAT/uat/payout/getAllMerchants",

        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (res?.data?.statusCode === 200) {
        setData(res?.data?.data);
      } else {
        console.log(res)
      }
    } catch (error: unknown) {
      console.error((error as Error).message);
    }
  };

  const handleClick = (mid: string, type: string) => {
    Active(mid, type);
  };

  const Active = async (mid: string, type: string) => {
    try {
      const res = await axios.put(
        `https://api2.lincpay.in/LincPayUAT/uat/payout/${type}/${mid}`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const Msg =
        type === "active"
          ? "Activated"
          : type === "deActive"
          ? "Deactivated"
          : type === "isApproved"
          ? "Approved"
          : type === "delete"
          ? "Deleted"
          : null;

      if (res.data.statusCode === 200) {
        showPopup({
          title: "Success",
          text: `Merchant ${Msg} Successfully.`,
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
    GetAllMerchant();
  }, [showPopup]);

  return (
    // <div cls>
    <DataTable data={data} columns={columns} />
    // </div>
  );
};

export default MerchantViewPayout;
