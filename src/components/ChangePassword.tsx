import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { cn } from "@/lib/utils";

export function ChangePasswordForm({
  onSubmit,
  className,
}: {
  onSubmit: (data: {
    newPassword: string;
    confirmPassword: string;
  }) => void;
  className?: string;
}) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = {
      newPassword: (event.target as HTMLFormElement).newPassword.value,
      confirmPassword: (event.target as HTMLFormElement).confirmPassword.value,
    };

    onSubmit(formData);  
  };

  return (
    <form className={cn("grid gap-4", className)} onSubmit={handleSubmit}>
      
      <div className="grid gap-2">
        <Label htmlFor="newPassword">New Password</Label>
        <Input
          id="newPassword"
          type="text"
          placeholder="Enter your new password"
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="confirmPassword">Confirm Password</Label>
        <Input
          id="confirmPassword"
          type="text"
          placeholder="Enter confirm password"
          required
        />
      </div>
      <Button type="submit" className="mt-2">
        Change Password
      </Button>
    </form>
  );
}
