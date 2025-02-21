import { usePopup } from "@/components/CustomPopup";
import { DataTable } from "@/components/ReusableTable";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ColumnDef } from "@tanstack/react-table";
import axios from "axios";
import {
  ArrowUpDown,
  CheckCheck,
  CircleX,
  UserCheck,
  UserX,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import Cookies from "js-cookie";
import {
  Dept_User_Enable_Disable,
  Get_All_Dept_User,
  Post_Update_Status,
} from "@/lib/Constants";
import { ToolTip } from "@/components/toolTip";

export type Payment = {
  id: string;
  amount: number;
  status: "Enable" | "Disable";
  email: string;
  referenceId: string;
  deptId: string;
  deptUserFullName: string;
  emailAdd: string;
  mobNo: string;
  deptName: string;
  reg_Id: string;
  showCreateButton: string;
};

interface CustomMeta {
  className?: string;
}

type CustomColumnDef<T> = ColumnDef<T> & {
  meta?: CustomMeta;
};

const DepartmentUser = () => {
  const [data, setData] = useState<Payment[]>([]);
  const [refresh, setRefresh] = useState(false);

  const { showPopup } = usePopup();
  const token = Cookies.get("access_token");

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
      accessorKey: "deptUserFullName",
      header: "Department User Name",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("deptUserFullName")}</div>
      ),
      meta: {
        className: "sticky left-0 bg-gray-50 z-10 w-20",
      },
    },
    {
      accessorKey: "emailAdd",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Email
          <ArrowUpDown />
        </Button>
      ),
      cell: ({ row }) => (
        <div className="lowercase">{row.getValue("emailAdd")}</div>
      ),
    },
    {
      accessorKey: "mobNo",
      header: "Mobile Number",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("mobNo")}</div>
      ),
    },
    {
      accessorKey: "deptId",
      header: "Department Id",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("deptId")}</div>
      ),
      meta: {
        className: "sticky left-0 bg-gray-50 z-10 w-20",
      },
    },
    {
      accessorKey: "deptName",
      header: "Department Name",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("deptName")}</div>
      ),
      meta: {
        className: "sticky left-0 bg-gray-50 z-10 w-20",
      },
    },
    {
        accessorKey: "showCreateButton",
        header: "Create Button",
        cell: ({ row }) => {
          const currentStatus = row.getValue("showCreateButton");
  
          return (
            <div className="flex items-center gap-4">
              <div className="flex gap-2 items-center">
                {currentStatus === "1" ? (
                  <ToolTip text="Enabled">
                    <CheckCheck color="green" />
                  </ToolTip>
                ) : currentStatus === "0" ? (
                  <ToolTip text="Disabled">
                    <CircleX color="red" />
                  </ToolTip>
                ) : null}
                <span
                  className={
                    currentStatus === "1"
                      ? "text-green-600"
                      : currentStatus === "0"
                      ? "text-red-600"
                      : ""
                  }
                >
                  {currentStatus === "1"
                    ? "Enabled"
                    : currentStatus === "0"
                    ? "Disabled"
                    : ""}
                </span>
              </div>
            </div>
          );
        },
      },
    {
      accessorKey: "status",
      header: "Approve / Reject",
      cell: ({ row }) => {
        const currentStatus = row.getValue("status");

        return (
          <div className="flex items-center gap-4">
            {currentStatus === "Pending" && (
              <div className="flex gap-2">
                <ToolTip text="Approve">
                  <CheckCheck
                    color="green"
                    className={"opacity-60 hover:opacity-100"}
                    onClick={() =>
                      handleApprove(
                        row.getValue("deptId"),
                        row.getValue("status")
                      )
                    }
                  />
                </ToolTip>
                <ToolTip text="Reject">
                  <CircleX
                    color="red"
                    className={"opacity-60 hover:opacity-100"}
                    onClick={() => handleReject(row.getValue("deptId"))}
                  />
                </ToolTip>
              </div>
            )}
          </div>
        );
      },
    },
    // {
    //   id: "actions",
    //   meta: {
    //     className: "sticky right-0 bg-gray-50 z-10",
    //   },
    //   enableHiding: false,
    //   cell: ({ row }) => {
    //     const depUser = row.original;

    //     return depUser.showCreateButton === "0" ? (
    //       <ToolTip text="Enable">
    //         <UserCheck
    //           size={22}
    //           color="green"
    //           onClick={() => handleEnableDisable(depUser, "enable")}
    //         />
    //       </ToolTip>
    //     ) : depUser?.showCreateButton === "1" ? (
    //       <ToolTip text="Disable">
    //         <UserX
    //           color="red"
    //           onClick={() => handleEnableDisable(depUser, "disable")}
    //           size={22}
    //         />
    //       </ToolTip>
    //     ) : null;
    //   },
    // },
    {
      id: "actions",
      meta: {
        className: "sticky right-0 bg-gray-50 z-10",
      },
      enableHiding: false,
      cell: ({ row }) => {
        const depUser = row.original;

        return depUser?.showCreateButton === "0" ? (
          <ToolTip text="Enable">
            <UserCheck
              size={22}
              color="green"
              onClick={() => handleEnableDisablebtn(depUser, "enable")}
            />
          </ToolTip>
        ) : depUser?.showCreateButton === "1" ? (
          <ToolTip text="Disable">
            <UserX
              color="red"
              onClick={() => handleEnableDisablebtn(depUser, "disable")}
            />
          </ToolTip>
        ) : null;
      },
    },
  ];

  const handleApprove = async (deptId: string, status: string) => {
    if (!deptId && status !== "Pending") {
      return;
    }

    const payloadForApproving = {
      status: "Approved",
      deptId: deptId,
      active: "true",
    };

    try {
      const response = await axios.put(
        `${Post_Update_Status}`,
        payloadForApproving,
        {
          headers: {
            Authentication: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      if (response?.data?.statusCode === 200) {
        showPopup({
          title: "Success",
          text: "Department Approved Successfully!",
          icon: "success",
          confirmButtonText: "ok",
        });
        setRefresh(!refresh);
      } else {
        showPopup({
          title: "Error",
          text: "Failed to Approve Department.",
          icon: "error",
          confirmButtonText: "OK",
        });
      }
    } catch (error) {
      console.error("Error approving department:", error);
    }
  };

  const handleReject = (deptId: string) => {
    showPopup({
      title: "Are you sure?",
      text: "Do you want to reject this department?",
      icon: "warning",
      remark: "remark",
      confirmButtonText: "Confirm",
      cancelButtonText: "Cancel",
      onConfirm: (remark) => rejectDepartment(remark, deptId),
    });
  };

  const rejectDepartment = async (
    remark: string | undefined,
    deptId: string
  ) => {
    if (!remark || remark === "") {
      return;
    }

    const payload = {
      status: "Rejected",
      deptId: deptId,
      remark,
      active: "false",
    };

    try {
      const response = await axios.put(`${Post_Update_Status}`, payload, {
        headers: {
          Authentication: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (response.data.statusCode === 200) {
        showPopup({
          title: "Rejected",
          text: "Department Rejected successfully!",
          icon: "success",
          confirmButtonText: "OK",
        });
        setRefresh(!refresh);
      }
    } catch (error) {
      console.error("Error rejecting department:", error);
    }
  };

  //   const handleEnableDisable = async (dept: Payment, action: string) => {
  //     if (!dept.reg_Id) {
  //       console.error("Department ID is missing:", dept);
  //       return;
  //     }

  //     showPopup({
  //       title: "Are you sure?",
  //       text: `Do you want to ${action} this department?`,
  //       icon: "warning",
  //       cancelButtonText: "Cancel",
  //       confirmButtonText: "Yes!",
  //       onConfirm: () => EnableDisable(dept.reg_Id, action),
  //       onCancel: () => {
  //         console.log("cancel");
  //       },
  //     });
  //   };

  const handleEnableDisablebtn = async (dept: Payment, action: string) => {
    if (!dept.reg_Id) {
      console.error("Registration ID is missing:", dept);
      return;
    }

    showPopup({
      title: "Are you sure?",
      text: `Do you want to ${action} this department?`,
      icon: "warning",
      cancelButtonText: "Cancel",
      confirmButtonText: "Yes!",
      onConfirm: () => EnableDisablebtn(dept.reg_Id, action),
      onCancel: () => {
        console.log("cancel");
      },
    });
  };

  //   const EnableDisable = async (id: string, action: string) => {
  //     try {
  //       const response = await axios.post(
  //         `${Dept_User_Enable_Disable + action}?reg_Id=${id}`,
  //         "",
  //         {
  //           headers: {
  //             Authentication: `Bearer ${token}`,
  //             "Content-Type": "application/json",
  //           },
  //         }
  //       );
  //       if (response.data.statusCode === 200) {
  //         showPopup({
  //           title: "Success",
  //           text: `Department ${action}d successfully!`,
  //           icon: "success",
  //           confirmButtonText: "OK",
  //         });
  //         setRefresh(!refresh);
  //       } else {
  //         showPopup({
  //           title: "Error",
  //           text: `Failed to ${action} department user.`,
  //           icon: "error",
  //           confirmButtonText: "OK",
  //         });
  //       }
  //       setRefresh(!refresh);
  //     } catch (error) {
  //       console.error("Error approving department:", error);
  //     }
  //   };

  const EnableDisablebtn = async (id: string, action: string) => {
    try {
      const response = await axios.post(
        `${Dept_User_Enable_Disable + action}?reg_Id=${id}`,
        "",
        {
          headers: {
            Authentication: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      if (response.data.statusCode === 200) {
        showPopup({
          title: "Success",
          text: `Department ${action}d successfully!`,
          icon: "success",
          confirmButtonText: "OK",
        });
        setRefresh(!refresh);
      } else {
        showPopup({
          title: "Error",
          text: `Failed to ${action} department user.`,
          icon: "error",
          confirmButtonText: "OK",
        });
      }
      setRefresh(!refresh);
    } catch (error) {
      console.error("Error approving department:", error);
    }
  };

  const GetAllDepartments = useCallback(async () => {
    try {
      const res = await axios.get(Get_All_Dept_User, {
        headers: {
          Authentication: "Bearer " + token,
          "Content-Type": "application/json",
        },
      });

      if (res?.data?.statusCode === 200) {
        setData(res?.data?.data);
      }
    } catch (error: unknown) {
      console.error((error as Error).message);
    }
  }, [token]);

  useEffect(() => {
    GetAllDepartments();
  }, [refresh, GetAllDepartments]);

  return (
    <>
      <DataTable data={data} columns={columns} />
    </>
  );
};

export default DepartmentUser;
