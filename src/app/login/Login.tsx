import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Cookies from "js-cookie";
import Lottie from "lottie-react";
import animationPath from "../../assets/LoginAnimation.json";

// import { useRouter } from "next/router";
import axios from "axios";
import { User_Login } from "@/lib/Constants";
import { useNavigate } from "react-router-dom";
const formSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, "Password must be at least 8 characters long"),
});

const Login = () => {
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(formSchema),
  });

  //   const { pathname } = useLocation();
  const navigate = useNavigate();

  // const { apiCallFnforPostOpenUrl } = useApiServices();
  // const { showPopup } = usePopup();
  // const navigate = useNavigate();
  const LoginFunction = async (data: {
    adminEmail: string;
    adminPassword: string;
  }) => {
    try {
      const res = await axios.post(User_Login, data);
      if (res?.data?.statusCode === 200) {
        Cookies.set("access_token", res?.data?.token);
        navigate("/dashboard");
      } else {
        // showPopup({
        //   title: "Alert",
        //   text: res?.message,
        //   icon: "warning",
        //   confirmButtonText: "OK",
        // });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onSubmit = () => {
    const credential = {
      adminEmail: "eprocure@lincpay.com",
      adminPassword: "SUPERADMIN",
    };

    LoginFunction(credential);
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="w-full h-full grid lg:grid-cols-2 p-4">
        <div className="max-w-xs m-auto w-full flex flex-col items-center">
          <p className="mt-4 text-2xl font-bold tracking-tight mb-4">
            Log in to E-Proc Admin
          </p>
          <Form {...form}>
            <form
              className="w-full space-y-4"
              onSubmit={form.handleSubmit(onSubmit)}
            >
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Email"
                        className="w-full"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        id="password"
                        type="password"
                        placeholder="Password"
                        className="w-full"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="mt-4 w-full">
                Continue
              </Button>
            </form>
          </Form>
        </div>
        <div className="bg-muted hidden lg:block rounded-lg  items-center justify-center h-[95vh]">
          <Lottie
            className="h-[95vh]"
            animationData={animationPath}
            loop={true}
            autoplay={true}
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
