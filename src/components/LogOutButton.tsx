"use client";

import { Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { logOutAction } from "@/actions/users";

function LogOutButton() {
    const router = useRouter();

    const [loading, setLoading] = useState(false);

    const handleLogOut = async () => {
        setLoading(true);

        const { errorMessage } = await logOutAction();

        if(errorMessage) {
            toast.error(errorMessage);
        }

        if(!errorMessage) {
            // toast.success("You have been successfully logged out");
            toast("Logged out", {
                description: "You have been successfully logged out",
                duration: 3000,
            });
            router.push("/");
        } else {
            toast.error(errorMessage);
        }

        setLoading(false);
        console.log("logging out...");
    };

    return (
        <Button
            variant="outline"
            onClick={handleLogOut}
            disabled={loading}
            className="w-24"
        >
            {loading ? <Loader2 className="animate-spin" /> : "Log Out"}
        </Button>
    );
}

export default LogOutButton;