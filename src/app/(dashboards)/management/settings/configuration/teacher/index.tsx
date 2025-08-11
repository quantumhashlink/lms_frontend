"use client";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { UserRound, Landmark } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { ConfigProps, UserType } from "../types";

export default function TeacherConfig({ 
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
        <h3 className="text-lg font-medium">Teacher ID Pattern</h3>
        <p className="text-sm text-muted-foreground">
          Configure how teacher IDs are generated in the system.
        </p>
      </div>
      
      <div className="space-y-4">
        <RadioGroup 
          defaultValue={data.patternType}
          value={data.patternType}
          onValueChange={(value) => handlePatternChange('teacher', value)}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div className="flex items-center space-x-2 border p-3 rounded-md">
            <RadioGroupItem value="TCHR{year}{sequence}" id="teacher-pattern-1" />
            <Label htmlFor="teacher-pattern-1" className="flex-1">
              <span className="font-medium">TCHR{'{year}'}{'{sequence}'}</span>
              <br />
              <span className="text-xs text-muted-foreground">Example: TCHR2025001</span>
            </Label>
          </div>
          <div className="flex items-center space-x-2 border p-3 rounded-md">
            <RadioGroupItem value="TCHR{sequence}" id="teacher-pattern-2" />
            <Label htmlFor="teacher-pattern-2" className="flex-1">
              <span className="font-medium">TCHR{'{sequence}'}</span>
              <br />
              <span className="text-xs text-muted-foreground">Example: TCHR001</span>
            </Label>
          </div>
          <div className="flex items-center space-x-2 border p-3 rounded-md">
            <RadioGroupItem value="T{year}{dept}{sequence}" id="teacher-pattern-3" />
            <Label htmlFor="teacher-pattern-3" className="flex-1">
              <span className="font-medium">T{'{year}'}{'{dept}'}{'{sequence}'}</span>
              <br />
              <span className="text-xs text-muted-foreground">Example: T2025SCI001</span>
            </Label>
          </div>
          <div className="flex items-center space-x-2 border p-3 rounded-md">
            <RadioGroupItem value="TCHR-{year}-{sequence}" id="teacher-pattern-4" />
            <Label htmlFor="teacher-pattern-4" className="flex-1">
              <span className="font-medium">TCHR-{'{year}'}-{'{sequence}'}</span>
              <br />
              <span className="text-xs text-muted-foreground">Example: TCHR-2025-001</span>
            </Label>
          </div>
          <div className="flex items-center space-x-2 border p-3 rounded-md">
            <RadioGroupItem value="{year}TCHR{sequence}" id="teacher-pattern-5" />
            <Label htmlFor="teacher-pattern-5" className="flex-1">
              <span className="font-medium">{'{year}'}TCHR{'{sequence}'}</span>
              <br />
              <span className="text-xs text-muted-foreground">Example: 2025TCHR001</span>
            </Label>
          </div>
          <div className="flex items-center space-x-2 border p-3 rounded-md">
            <RadioGroupItem value="custom" id="teacher-pattern-6" />
            <Label htmlFor="teacher-pattern-6" className="flex-1">
              <span className="font-medium">Custom Pattern</span>
              <br />
              <span className="text-xs text-muted-foreground">Create your own pattern</span>
            </Label>
          </div>
        </RadioGroup>

        {data.patternType === 'custom' && (
          <div className="space-y-2">
            <Label htmlFor="teacher-custom-pattern">Custom Pattern</Label>
            <Input 
              id="teacher-custom-pattern" 
              placeholder="e.g., T-{year}-{sequence}" 
              className="max-w-md"
              value={data.customPattern}
              onChange={(e) => setData(prev => ({ ...prev, customPattern: e.target.value }))}
            />
            <p className="text-xs text-muted-foreground">
              Available variables: {'{year}'}, {'{sequence}'}, {'{dept}'}, {'{subject}'}
            </p>
          </div>
        )}
        
        <div className="space-y-2">
          <Label htmlFor="teacher-sequence">Sequence Number Format</Label>
          <Select
            defaultValue={data.sequenceSettings}
            value={data.sequenceSettings}
            onValueChange={(value) => handleSequenceChange('teacher', value)}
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
            id="teacher-reset-sequence" 
            defaultChecked={true}
            checked={data.resetSequenceYearly}
            onCheckedChange={(checked) => handleResetChange('teacher', checked)}
          />
          <Label htmlFor="teacher-reset-sequence">Reset sequence numbers yearly</Label>
        </div>
        
        <div className="mt-4 bg-blue-50 p-3 rounded-lg border border-blue-200">
          <h3 className="font-medium text-sm text-blue-800 mb-2">ID Preview</h3>
          <div className="font-mono text-blue-700 bg-white px-3 py-2 rounded border border-blue-100">
            {data.patternType === 'custom' ? 
              (data.customPattern || "TCHR2025") + (data.sequenceSettings === '4 Digits 0001-9099' ? '0001' : 
              data.sequenceSettings === '3 Digits 001-999' ? '001' :
              data.sequenceSettings === '5 Digits 00001-99999' ? '00001' : '1') : 
              data.patternType === 'TCHR{year}{sequence}' ? 'TCHR2025' + (data.sequenceSettings === '4 Digits 0001-9099' ? '0001' : 
              data.sequenceSettings === '3 Digits 001-999' ? '001' : 
              data.sequenceSettings === '5 Digits 00001-99999' ? '00001' : '1') :
              data.patternType === 'TCHR{sequence}' ? 'TCHR' + (data.sequenceSettings === '4 Digits 0001-9099' ? '0001' : 
              data.sequenceSettings === '3 Digits 001-999' ? '001' : 
              data.sequenceSettings === '5 Digits 00001-99999' ? '00001' : '1') :
              data.patternType === 'T{year}{dept}{sequence}' ? 'T2025SCI' + (data.sequenceSettings === '4 Digits 0001-9099' ? '0001' : 
              data.sequenceSettings === '3 Digits 001-999' ? '001' : 
              data.sequenceSettings === '5 Digits 00001-99999' ? '00001' : '1') :
              data.patternType === 'TCHR-{year}-{sequence}' ? 'TCHR-2025-' + (data.sequenceSettings === '4 Digits 0001-9099' ? '0001' : 
              data.sequenceSettings === '3 Digits 001-999' ? '001' : 
              data.sequenceSettings === '5 Digits 00001-99999' ? '00001' : '1') :
              '2025TCHR' + (data.sequenceSettings === '4 Digits 0001-9099' ? '0001' : 
              data.sequenceSettings === '3 Digits 001-999' ? '001' : 
              data.sequenceSettings === '5 Digits 00001-99999' ? '00001' : '1')
            }
          </div>
        </div>
        
        <Separator className="my-2" />
        
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="institute-name-teacher">Institute Name</Label>
            <div className="flex items-center p-2 rounded-md border bg-muted/50 h-10">
              <Landmark className="h-4 w-4 mr-2 text-muted-foreground" />
              <span className="text-sm font-medium">{tenant || "No tenant specified"}</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email-pattern-teacher">Email Pattern</Label>
            <Select
              defaultValue={data.emailPattern}
              value={data.emailPattern}
              onValueChange={(value) => handleEmailChange('teacher', value)}
            >
              <SelectTrigger className="w-full" style={{ width: '400px' }}>
                <SelectValue placeholder="Select email pattern" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">{'{id}'}@{tenant ? tenant.toLowerCase().replace(/\s+/g, '') : 'yourschool'}.edu</SelectItem>
                <SelectItem value="with-name">{'{firstname}.{lastname}'}@{tenant ? tenant.toLowerCase().replace(/\s+/g, '') : 'yourschool'}.edu</SelectItem>
                <SelectItem value="with-dept">{'{firstname}.{lastname}.{department}'}@{tenant ? tenant.toLowerCase().replace(/\s+/g, '') : 'yourschool'}.edu</SelectItem>
                <SelectItem value="staff">{'{firstname}.{lastname}'}@staff.{tenant ? tenant.toLowerCase().replace(/\s+/g, '') : 'yourschool'}.edu</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Sample email: {data.emailPattern === 'default' ? 'TCHR20250001' : 
                            data.emailPattern === 'with-name' ? 'john.doe' :
                            data.emailPattern === 'with-dept' ? 'john.doe.science' :
                            'john.doe@staff'}@{data.emailPattern === 'staff' ? 'staff.' : ''}{tenant ? tenant.toLowerCase().replace(/\s+/g, '') : 'yourschool'}.edu
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
