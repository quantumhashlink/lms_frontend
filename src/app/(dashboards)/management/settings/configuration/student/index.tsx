"use client";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Users, Landmark } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { ConfigProps, UserType } from "../types";

export default function StudentConfig({ 
  data, 
  setData, 
  tenant, 
  handlePatternChange, 
  handleSequenceChange, 
  handleResetChange,
  handleEmailChange
}: ConfigProps) {
  
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Student ID Pattern</h3>
        <p className="text-sm text-muted-foreground">
          Configure how student IDs are generated in the system.
        </p>
      </div>
      
      <div className="space-y-4">
        <RadioGroup 
          defaultValue={data.patternType}
          value={data.patternType}
          onValueChange={(value) => handlePatternChange('student', value)}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div className="flex items-center space-x-2 border p-3 rounded-md">
            <RadioGroupItem value="STD{year}{sequence}" id="student-pattern-1" />
            <Label htmlFor="student-pattern-1" className="flex-1">
              <span className="font-medium">STD{'{year}'}{'{sequence}'}</span>
              <br />
              <span className="text-xs text-muted-foreground">Example: STD2025001</span>
            </Label>
          </div>
          <div className="flex items-center space-x-2 border p-3 rounded-md">
            <RadioGroupItem value="STD{sequence}" id="student-pattern-2" />
            <Label htmlFor="student-pattern-2" className="flex-1">
              <span className="font-medium">STD{'{sequence}'}</span>
              <br />
              <span className="text-xs text-muted-foreground">Example: STD001</span>
            </Label>
          </div>
          <div className="flex items-center space-x-2 border p-3 rounded-md">
            <RadioGroupItem value="S{year}{campus}{sequence}" id="student-pattern-3" />
            <Label htmlFor="student-pattern-3" className="flex-1">
              <span className="font-medium">S{'{year}'}{'{campus}'}{'{sequence}'}</span>
              <br />
              <span className="text-xs text-muted-foreground">Example: S2025M001</span>
            </Label>
          </div>
          <div className="flex items-center space-x-2 border p-3 rounded-md">
            <RadioGroupItem value="STD-{year}-{sequence}" id="student-pattern-4" />
            <Label htmlFor="student-pattern-4" className="flex-1">
              <span className="font-medium">STD-{'{year}'}-{'{sequence}'}</span>
              <br />
              <span className="text-xs text-muted-foreground">Example: STD-2025-001</span>
            </Label>
          </div>
          <div className="flex items-center space-x-2 border p-3 rounded-md">
            <RadioGroupItem value="{year}STD{sequence}" id="student-pattern-5" />
            <Label htmlFor="student-pattern-5" className="flex-1">
              <span className="font-medium">{'{year}'}STD{'{sequence}'}</span>
              <br />
              <span className="text-xs text-muted-foreground">Example: 2025STD001</span>
            </Label>
          </div>
          <div className="flex items-center space-x-2 border p-3 rounded-md">
            <RadioGroupItem value="custom" id="student-pattern-6" />
            <Label htmlFor="student-pattern-6" className="flex-1">
              <span className="font-medium">Custom Pattern</span>
              <br />
              <span className="text-xs text-muted-foreground">Create your own pattern</span>
            </Label>
          </div>
        </RadioGroup>

        {data.patternType === 'custom' && (
          <div className="space-y-2">
            <Label htmlFor="student-custom-pattern">Custom Pattern</Label>
            <Input 
              id="student-custom-pattern" 
              placeholder="e.g., S-{year}-{sequence}" 
              className="max-w-md"
              value={data.customPattern}
              onChange={(e) => setData(prev => ({ ...prev, customPattern: e.target.value }))}
            />
            <p className="text-xs text-muted-foreground">
              Available variables: {'{year}'}, {'{sequence}'}, {'{campus}'}, {'{department}'}
            </p>
          </div>
        )}
        
        <div className="space-y-2">
          <Label htmlFor="student-sequence">Sequence Number Format</Label>
          <Select
            defaultValue={data.sequenceSettings}
            value={data.sequenceSettings}
            onValueChange={(value) => handleSequenceChange('student', value)}
          >
            <SelectTrigger className="w-full max-w-md">
              <SelectValue placeholder="Select format" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="4 Digits 0001-9099">4 Digits (0001-9999)</SelectItem>
              <SelectItem value="3 Digits 001-999">3 Digits (001-999)</SelectItem>
              <SelectItem value="5 Digits 00001-99999">5 Digits (00001-99999)</SelectItem>
              <SelectItem value="No padding 1-9999">No padding (1-9999)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-center space-x-2">
          <Switch 
            id="student-reset-sequence" 
            defaultChecked={true}
            checked={data.resetSequenceYearly}
            onCheckedChange={(checked) => handleResetChange('student', checked)}
          />
          <Label htmlFor="student-reset-sequence">Reset sequence numbers yearly</Label>
        </div>
        
        <div className="mt-4 bg-blue-50 p-3 rounded-lg border border-blue-200">
          <h3 className="font-medium text-sm text-blue-800 mb-2">ID Preview</h3>
          <div className="font-mono text-blue-700 bg-white px-3 py-2 rounded border border-blue-100">
            {data.patternType === 'custom' ? 
              (data.customPattern || "STD2025") + (data.sequenceSettings === '4 Digits 0001-9099' ? '0001' : 
              data.sequenceSettings === '3 Digits 001-999' ? '001' :
              data.sequenceSettings === '5 Digits 00001-99999' ? '00001' : '1') : 
              data.patternType === 'STD{year}{sequence}' ? 'STD2025' + (data.sequenceSettings === '4 Digits 0001-9099' ? '0001' : 
              data.sequenceSettings === '3 Digits 001-999' ? '001' : 
              data.sequenceSettings === '5 Digits 00001-99999' ? '00001' : '1') :
              data.patternType === 'STD{sequence}' ? 'STD' + (data.sequenceSettings === '4 Digits 0001-9099' ? '0001' : 
              data.sequenceSettings === '3 Digits 001-999' ? '001' : 
              data.sequenceSettings === '5 Digits 00001-99999' ? '00001' : '1') :
              data.patternType === 'S{year}{campus}{sequence}' ? 'S2025M' + (data.sequenceSettings === '4 Digits 0001-9099' ? '0001' : 
              data.sequenceSettings === '3 Digits 001-999' ? '001' : 
              data.sequenceSettings === '5 Digits 00001-99999' ? '00001' : '1') :
              data.patternType === 'STD-{year}-{sequence}' ? 'STD-2025-' + (data.sequenceSettings === '4 Digits 0001-9099' ? '0001' : 
              data.sequenceSettings === '3 Digits 001-999' ? '001' : 
              data.sequenceSettings === '5 Digits 00001-99999' ? '00001' : '1') :
              '2025STD' + (data.sequenceSettings === '4 Digits 0001-9099' ? '0001' : 
              data.sequenceSettings === '3 Digits 001-999' ? '001' : 
              data.sequenceSettings === '5 Digits 00001-99999' ? '00001' : '1')
            }
          </div>
        </div>
        
        <Separator className="my-2" />
        
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="institute-name-student">Institute Name</Label>
            <div className="flex items-center p-2 rounded-md border bg-muted/50 h-10">
              <Landmark className="h-4 w-4 mr-2 text-muted-foreground" />
              <span className="text-sm font-medium">{tenant || "No tenant specified"}</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email-pattern-student">Email Pattern</Label>
            <Select
              defaultValue={data.emailPattern}
              value={data.emailPattern}
              onValueChange={(value) => handleEmailChange('student', value)}
            >
              <SelectTrigger className="w-full" style={{ width: '400px' }}>
                <SelectValue placeholder="Select email pattern" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">{'{id}'}@{tenant ? tenant.toLowerCase().replace(/\s+/g, '') : 'yourschool'}.edu</SelectItem>
                <SelectItem value="with-name">{'{firstname}.{lastname}'}@{tenant ? tenant.toLowerCase().replace(/\s+/g, '') : 'yourschool'}.edu</SelectItem>
                <SelectItem value="with-year">{'{id}'}.{'{year}'}@{tenant ? tenant.toLowerCase().replace(/\s+/g, '') : 'yourschool'}.edu</SelectItem>
                <SelectItem value="name-year">{'{firstname}.{lastname}'}.{'{year}'}@{tenant ? tenant.toLowerCase().replace(/\s+/g, '') : 'yourschool'}.edu</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Sample email: {data.emailPattern === 'default' ? 'STD20250001' : 
                            data.emailPattern === 'with-name' ? 'john.doe' :
                            data.emailPattern === 'with-year' ? 'STD20250001.2025' :
                            'john.doe.2025'}@{tenant ? tenant.toLowerCase().replace(/\s+/g, '') : 'yourschool'}.edu
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
