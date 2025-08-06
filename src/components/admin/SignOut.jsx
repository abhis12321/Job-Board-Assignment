import { authAPI } from "@/api/auth";
import { useMutationHandler } from "@/hooks/useMutationHandler";
import { useToast } from "../toast/toastProvider";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";

export default function SignOut() {
  const { toast } = useToast();
  const router = useRouter();

  const { mutate: signOut, isPending: signingOut } = useMutationHandler(
    authAPI.signout,
    {
      onSuccess: () => {
        toast({
          title: "Success",
          description: "You have been signed-out successfully!",
        });
        router.refresh();
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Sign-out Failed!",
          variant: "destructive",
        });
      },
    }
  );

  return (
    <Button onClick={signOut} variant="blue">
      {signingOut ? "Signing out.." : "Sign Out"}
    </Button>
  );
}
