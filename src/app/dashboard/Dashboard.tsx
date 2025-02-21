import { Avatar, AvatarFallback } from "@radix-ui/react-avatar";
import { Users, CreditCard, Activity } from "lucide-react";
import { Get_All_Bidders, Get_All_Dept } from "../../lib/Constants";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import axios from "axios";
import Cookies from "js-cookie";
import { overviewChartData, salesData } from "@/lib/DummyData";
import { useEffect, useState } from "react";
type Department = {
  active: boolean;
  status: string;
};

export default function Dashboard() {
  const [totalDepartments, setTotalDepartments] = useState(0);
  const [totalBiddersCount, setTotalBiddersCount] = useState(0);
  const [activeDepartments, setActiveDepartments] = useState([]);
  const [inactiveDepartments, setInactiveDepartments] = useState([]);
  const [pendingDepartments, setPendingDepartments] = useState([]);
  const [rejectedDepartments, setRejectedDepartments] = useState([]);

  const token = Cookies.get("access_token");

  useEffect(() => {
    const headers = {
      Authentication: `Bearer ${token}`,
      "Content-Type": "application/json",
    };

    const fetchTotalDepartments = async () => {
      try {
        const response = await axios.get(Get_All_Dept, { headers });
        const departments = response?.data?.data || [];

        const activeDepartments = departments.filter(
          (department: Department) =>
            department?.active === true &&
            department?.status?.toLowerCase() === "approved"
        );

        const inactiveDepartments = departments.filter(
          (department: Department) =>
            department?.active === false &&
            department?.status.toLowerCase() === "approved"
        );
        const pendingDepartments = departments.filter(
          (department: Department) =>
            department?.status?.toLowerCase() === "pending"
        );
        const rejectedDepartments = departments.filter(
          (departments: Department) =>
            departments?.status?.toLowerCase() === "rejected"
        );

        setActiveDepartments(activeDepartments.length); // To display active departments
        setInactiveDepartments(inactiveDepartments.length); // To display inactive departments
        setPendingDepartments(pendingDepartments.length); // to display pending departments
        setTotalDepartments(departments?.length); // To display total departments
        setRejectedDepartments(rejectedDepartments.length); // display rejected department
      } catch (error) {
        console.error("Error fetching total departments:", error);
      }
    };

    const fetchBidders = async () => {
      try {
        const response = await axios.get(Get_All_Bidders, { headers });

        console.log(response?.data?.data.length);
        setTotalBiddersCount(response?.data?.data.length);
      } catch (error) {
        console.error("Error fetching bidders:", error);
      }
    };

    fetchTotalDepartments();

    fetchBidders();
  }, [token]);

  return (
    <div className="flex-1 space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Departments
            </CardTitle>
            <Users className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalDepartments}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Departments
            </CardTitle>
            <Users className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeDepartments}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Inactive Departments
            </CardTitle>
            <CreditCard className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inactiveDepartments}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Pending Departments
            </CardTitle>
            <Activity className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingDepartments}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Rejected Departments
            </CardTitle>
            <Activity className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{rejectedDepartments}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bidders</CardTitle>
            <Activity className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalBiddersCount}</div>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-2 lg:col-span-4">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={overviewChartData}>
                <XAxis
                  dataKey="name"
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `$${value}`}
                />
                <Bar
                  dataKey="total"
                  fill="currentColor"
                  radius={[4, 4, 0, 0]}
                  className="fill-primary"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="col-span-2 lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Sales</CardTitle>
            <CardDescription>You made 265 sales this month.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {salesData.map((sale) => (
                <div
                  key={sale.name}
                  className="flex items-center justify-between gap-4 border-b border-muted-foreground pb-4 last:border-none"
                >
                  <div className="flex items-center gap-4 justify-center">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback>{sale.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium leading-none">
                        {sale.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {sale.email}
                      </p>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-right">
                    {sale.amount}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
