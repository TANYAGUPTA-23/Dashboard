"use client"

import useSWR from "swr"
import { fetcher } from "@/lib/api"
import { Card, CardContent } from "@/components/ui/card"
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export default function TeamMembers() {
  const { data } = useSWR("/api/dashboard/team", fetcher)

  if (!data) return null

  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        <div>
          <h2 className="font-semibold">Team Members</h2>
          <p className="text-sm text-muted-foreground">
            Invite your team members to collaborate.
          </p>
        </div>

        <div className="space-y-4">
          {data.map((user) => (
            <div
              key={user.id}
              className="flex items-center justify-between"
            >
              {/* Left: Avatar + Info */}
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage
                    src={user.avatar}
                    alt={user.name}
                  />
                  <AvatarFallback>
                    {user.name[0]}
                  </AvatarFallback>
                </Avatar>

                <div className="leading-tight">
                  <p className="text-sm font-semibold">
                    {user.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {user.email}
                  </p>
                </div>
              </div>

              {/* Right: Role Picker */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-md px-3 text-xs flex items-center gap-1"
                  >
                    {user.role}
                    <ChevronDown className="h-3 w-3" />
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent>
                  <DropdownMenuItem>Owner</DropdownMenuItem>
                  <DropdownMenuItem>Member</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
