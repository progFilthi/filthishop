"use client"


import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { motion } from "motion/react"
import { useEffect, useState } from "react"


import type { User } from "@/types"

export default function ProfilePage() {

  const apiBaseUrl = "http://localhost:8080"
  const [user, setUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: ""
  });

  useEffect(()=>{
    const fetchUser = async () => {
        try {
          const response = await fetch(`${apiBaseUrl}/api/v1/users/user-profile`, {
            method: "GET",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
          });

          if (!response.ok) {
            if (response.status === 401) {
              return null;
            }
            throw new Error("Failed to fetch user profile");
          }
          const data = await response.json();
          setUser(data);
          setFormData({
            name: data.name || "",
            email: data.email || ""
          });
        } catch (error) {
          console.error("Error fetching user profile:", error);
        }
    }

    fetchUser();
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold">Profile</h1>
        <p className="text-muted-foreground mt-2">
          Manage your account settings.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.1 }}
        >
           <Card>
             <CardHeader>
               <CardTitle>Personal Information</CardTitle>
               <CardDescription>
                 Your basic account details.
               </CardDescription>
             </CardHeader>
             <CardContent className="space-y-6">
               <div className="flex items-center gap-4">
                 <Avatar className="h-20 w-20">
                   <AvatarImage src={user?.picture} alt={user?.name} />
                   <AvatarFallback className="text-lg">
                     {user?.name?.charAt(0).toUpperCase()}
                   </AvatarFallback>
                 </Avatar>
                 <div>
                   <Button variant="outline" size="sm">Change Avatar</Button>
                 </div>
               </div>

               <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input 
                      id="name" 
                      value={formData.name} 
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      value={formData.email} 
                      disabled 
                    />
                   <p className="text-xs text-muted-foreground">
                     Email cannot be changed as it is linked to your Google account.
                   </p>
                 </div>
               </div>

               <Button>Save Changes</Button>
             </CardContent>
           </Card>
        </motion.div>
      </div>
    </div>
  )
}
