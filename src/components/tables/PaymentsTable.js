"use client";

import { useState } from "react";
import useSWR from "swr";
import { fetcher } from "@/lib/api";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { ArrowUpDown, MoreHorizontal, ChevronDown } from "lucide-react";

export default function PaymentsTable({ dateRange }) {
  const from = dateRange?.from?.toISOString().split("T")[0];
  const to = dateRange?.to?.toISOString().split("T")[0];

  const { data } = useSWR(
    from && to
      ? `/api/dashboard/payments?from=${from}&to=${to}`
      : "/api/dashboard/payments",
    fetcher,
  );

  const [search, setSearch] = useState("");

  if (!data) return null;

  const filtered = data.filter((p) =>
    p.email.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Payments</h2>
            <p className="text-sm text-muted-foreground">
              Manage your payments.
            </p>
          </div>

          <Button variant="outline" className="flex items-center gap-1">
            Columns
            <ChevronDown className="h-4 w-4" />
          </Button>
        </div>

        {/* Filter */}
        <Input
          placeholder="Filter emails..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm border-muted-foreground/30 focus-visible:ring-0"
        />

        {/* Table */}
        <Table className="border rounded-lg">
          <TableHeader>
            <TableRow className="h-12">
              <TableHead className="w-[40px]">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded-md border border-muted-foreground/40"
                />
              </TableHead>

              <TableHead>Status</TableHead>

              <TableHead>
                Email
                <ArrowUpDown className="ml-1 inline h-3 w-3" />
              </TableHead>

              <TableHead className="text-right">Amount</TableHead>

              <TableHead className="w-[32px]" />
            </TableRow>
          </TableHeader>

          <TableBody>
            {filtered.map((row) => (
              <TableRow key={row.id} className="h-12">
                <TableCell>
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded-md border border-muted-foreground/40"
                  />
                </TableCell>

                <TableCell>{row.status}</TableCell>

                <TableCell>{row.email}</TableCell>

                <TableCell className="text-right pr-4">
                  ${row.amount.toFixed(2)}
                </TableCell>

                <TableCell className="pl-2">
                  <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
