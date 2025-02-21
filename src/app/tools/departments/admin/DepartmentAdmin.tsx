import { usePopup } from "@/components/CustomPopup";
import { DataTable } from "@/components/ReusableTable";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ColumnDef } from "@tanstack/react-table";
import {
  ArrowUpDown,
  CheckCheck,
  CircleHelp,
  CircleX,
  UserCheck,
  UserPen,
  UserX,
} from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";
import Cookies from "js-cookie";
import {
  Get_All_Dept,
  Post_Disable,
  Post_Enable,
  Post_Update_Password,
  Post_Update_Status,
} from "@/lib/Constants";
import { ChangePasswordForm } from "@/components/ChangePassword";
import { ToolTip } from "@/components/toolTip";
import { DrawerDialog } from "@/components/DialogAndDrawer";
import { useApiServices } from "@/hooks/api-services";
export type Payment = {
  id: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
  referenceId: string;
  deptId: string;
  active: boolean;
};

interface CustomMeta {
  className?: string;
}

type CustomColumnDef<T> = ColumnDef<T> & {
  meta?: CustomMeta;
};

const DepartmentAdmin = () => {
  const [data, setData] = useState<Payment[]>([]);
  const [refresh, setRefresh] = useState(false);
  const [editOn, setEditOn] = useState(false);
  const [deptId, setDepId] = useState("");

  const { showPopup } = usePopup();
  const token = Cookies.get("access_token");
  const { get, post, put } = useApiServices();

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
      accessorKey: "deptAdminName",
      header: "Department Admin Name",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("deptAdminName")}</div>
      ),
      meta: {
        className: "sticky left-0 bg-gray-50 z-10 w-20",
      },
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
      accessorKey: "designation",
      header: "Designation",
      meta: {
        className: "sticky left-20 bg-gray-50 z-10",
      },
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("designation")}</div>
      ),
    },
    {
      accessorKey: "deptEmailId",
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
        <div className="lowercase">{row.getValue("deptEmailId")}</div>
      ),
    },
    {
      accessorKey: "deptPhoneNo",
      header: "Mobile Number",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("deptPhoneNo")}</div>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const currentStatus = row.getValue("status");

        return (
          <div className="flex items-center gap-4">
            <div className="flex gap-2 items-center">
              {currentStatus === "Approved" ? (
                <ToolTip text="Approve">
                  <CheckCheck color="green" />
                </ToolTip>
              ) : currentStatus === "Rejected" ? (
                <ToolTip text="Reject">
                  <CircleX color="red" />
                </ToolTip>
              ) : currentStatus === "Pending" ? (
                <ToolTip text="Pending">
                  <CircleHelp color="#fa9200" />
                </ToolTip>
              ) : null}
              <span
                className={
                  currentStatus === "Approved"
                    ? "text-green-600"
                    : currentStatus === "Rejected"
                    ? "text-red-600"
                    : currentStatus === "Pending"
                    ? "text-amber-600"
                    : ""
                }
              >
                {currentStatus as React.ReactNode}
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
    {
      id: "edit",
      meta: {
        className: "sticky right-0 bg-gray-50 z-10",
      },
      enableHiding: false,
      cell: ({ row }) => {
        const depAdmin = row.original;

        return (
          <ToolTip text="Edit">
            <UserPen
              size={22}
              onClick={() => handleEditClick(String(depAdmin?.deptId))}
            />
          </ToolTip>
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
        const depAdmin = row.original;

        return depAdmin?.active ? (
          <ToolTip text="Disable">
            <UserX
              size={22}
              color="red"
              onClick={() => handleEnableDisable(depAdmin, "Disable")}
            />
          </ToolTip>
        ) : (
          <ToolTip text="Enable">
            <UserCheck
              color="green"
              onClick={() => handleEnableDisable(depAdmin, "Enable")}
              size={22}
            />
          </ToolTip>
        );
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
      const response = await put<{
        message: string;
        statusCode: number;
        data: [];
      }>(`${Post_Update_Status}`, { data: payloadForApproving });
      if (response?.statusCode === 200) {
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

  const handleReject = (deptId: string | undefined) => {
    if (!deptId) {
      console.error("Department ID is missing.");
      return;
    }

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
      const response = await put<{
        message: string;
        statusCode: number;
        data: [];
      }>(`${Post_Update_Status}`, { data: payload });

      if (response.statusCode === 200) {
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

  const handleEditClick = (id: string) => {
    setEditOn(true);
    setDepId(id);
  };

  const handleEnableDisable = async (
    dept: { deptId: string; active?: boolean },
    action: string
  ) => {
    if (!dept.deptId) {
      console.error("Department ID is missing:", dept);
      return;
    }
    const payload = { deptId: dept?.deptId };

    showPopup({
      title: "Are you sure?",
      text: `Do you want to ${action} this department?`,
      icon: "warning",
      cancelButtonText: "Cancel",
      confirmButtonText: "Yes!",
      onConfirm: () => EnableDisable(payload, dept?.deptId, action),
      onCancel: () => {
        console.log("cancel");
      },
    });
  };

  const changePass = async (formData: { newPassword: string }) => {
    try {
      const res = await put<{ message: string; statusCode: number; data: [] }>(
        Post_Update_Password,
        {
          data: {
            deptId: deptId,
            newLoginPass: formData?.newPassword,
          },
        }
      );
      if (res?.statusCode === 200) {
        showPopup({
          title: "Success",
          text: "Password Changed successfully!",
          icon: "success",
          confirmButtonText: "OK",
        });
        setRefresh(!refresh);
      } else {
        showPopup({
          title: "Error",
          text: "Failed to Change Password.",
          icon: "error",
          confirmButtonText: "OK",
        });
      }
      setEditOn(false);
    } catch (error) {
      console.error("Error updating password:", error);
    }
  };

  const EnableDisable = async (payload: object, id: string, action: string) => {
    try {
      const response = await post<{
        message: string;
        statusCode: number;
        data: [];
      }>(
        `${
          action === "Disable"
            ? Post_Disable
            : action === "Enable"
            ? Post_Enable
            : null
        }?deptId=${id}`,
        payload
      );
      if (response.statusCode === 200) {
        showPopup({
          title: "Success",
          text: `Department ${action} successfully!`,
          icon: "success",
          confirmButtonText: "OK",
        });
        setRefresh(!refresh);
      } else {
        showPopup({
          title: "Error",
          text: `Failed to ${action} Department.`,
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
      const res = await get<{ message: string; statusCode: number; data: [] }>(
        Get_All_Dept
      );

      if (res?.statusCode === 200) {
        setData(res?.data);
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
      <DrawerDialog
        isOpen={editOn}
        onOpenChange={setEditOn}
        title="Change Credentials"
        description="Make changes to your credentials here. Click save when you're done."
      >
        <ChangePasswordForm onSubmit={changePass} />
      </DrawerDialog>
    </>
  );
};

export default DepartmentAdmin;
