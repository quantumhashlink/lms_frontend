"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ExaminationDashboard() {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Examination Dashboard</h1>
      
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Welcome to Dashboard</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <p className="text-xl">Examination Dashboard</p>
        </CardContent>
      </Card>
    </div>
  );
}
