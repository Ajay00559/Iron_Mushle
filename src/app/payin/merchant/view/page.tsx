"use client";
import { usePopup } from "@/components/CustomPopup";
import { DataTable } from "@/components/ReusableTable";
import { ToolTip } from "@/components/toolTip";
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
import {
  ArrowUpDown,
  ArrowUpRight,
  CheckCheck,
  CircleHelp,
  MoreHorizontal,
} from "lucide-react";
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

const MerchantViewPayin = () => {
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
      accessorKey: "enckey",
      header: "Encryption Key",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("enckey")}</div>
      ),
    },
    {
      accessorKey: "callbackurl",
      header: "Callback URL",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("callbackurl")}</div>
      ),
    },

    {
      accessorKey: "approved",
      header: "Status",
      cell: ({ row }) => {
        const currentStatus = row.getValue("approved");

        return (
          <div className="flex items-center gap-4">
            {/* Display all icons with conditional opacity */}
            <div className="flex gap-2 items-center">
              {currentStatus ? (
                <ToolTip text="Approve">
                  <CheckCheck color="green" />
                </ToolTip>
              ) : (
                <ToolTip text="Pending">
                  <CircleHelp color="#fa9200" />
                </ToolTip>
              )}
              <span
                className={currentStatus ? "text-green-600" : "text-amber-600"}
              >
                {currentStatus ? "Approved" : "Pending"}
              </span>
            </div>
          </div>
        );
      },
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
      accessorKey: "payoutTxn",
      header: () => <div className="text-right"> </div>,
      cell: ({ row }) => {
        return (
          <ToolTip text="Go to transections">
            <ArrowUpRight
              onClick={() => handleRedirect(row.original.mid, "payin")}
            />
          </ToolTip>
        );
      },
    },
    {
      id: "actions",
      meta: {
        className: "sticky right-0 bg-gray-50",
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
            <DropdownMenuContent
              align="end"
              className="bg-gray-50 absolute right-0 z-50"
            >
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
                  onClick={() => handleClick(merchant.mid, "Approve")}
                >
                  Approve
                </DropdownMenuItem>
              ) : null}
              {/* <DropdownMenuItem
                onClick={(e) => handleClick(merchant.mid, "delete")}
              >
                Delete
              </DropdownMenuItem> */}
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
        "https://api2.lincpay.in/LincPayUAT/uat/payin/getAll",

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

  const handleClick = (mid: string, type: string) => {
    Active(mid, type);
  };

  const Active = async (mid: string, type: string) => {
    const payload1 = {
      mid: mid,
      status: true,
    };

    const payload2 = {
      mid: mid,
      active: true,
    };

    try {
      const res = await axios.put(
        `https://api2.lincpay.in/LincPayUAT/uat/payin/${
          type === "Approve" ? "approve" : "active"
        }`,

        type === "Approve" ? payload1 : payload2,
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
          : type === "Approve"
          ? "Approved"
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

export default   MerchantViewPayin;