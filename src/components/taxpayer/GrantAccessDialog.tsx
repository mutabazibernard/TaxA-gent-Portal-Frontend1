import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { Alert, AlertDescription } from '../ui/alert';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '../ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Badge } from '../ui/badge';
import { Shield, Search, CheckCircle, AlertTriangle, Eye, Edit, Lock } from 'lucide-react';

interface GrantAccessDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  existingAgent?: any;
  onClose: () => void;
}

const availableAgents = [
  { id: 'AGT1247', name: 'Jean Uwimana', license: 'RRA-TAL-2024-1247', region: 'Kigali' },
  { id: 'AGT1246', name: 'Marie Mukamana', license: 'RRA-TAL-2024-1246', region: 'Eastern' },
  { id: 'AGT1245', name: 'Patrick Nkusi', license: 'RRA-TAL-2024-1245', region: 'Kigali' },
  { id: 'AGT1244', name: 'Grace Uwera', license: 'RRA-TAL-2024-1244', region: 'Southern' },
];

export function GrantAccessDialog({ open, onOpenChange, existingAgent, onClose }: GrantAccessDialogProps) {
  const [selectedAgent, setSelectedAgent] = useState(existingAgent?.id || '');
  const [searchOpen, setSearchOpen] = useState(false);
  const [privileges, setPrivileges] = useState({
    viewRecords: existingAgent?.privileges?.includes('View Records') ?? true,
    editImports: existingAgent?.privileges?.includes('Edit Imports') ?? false,
    downloadRecords: false,
    noPassword: true,
  });

  const handleSubmit = () => {
    if (!selectedAgent) {
      alert('Please select a tax agent');
      return;
    }

    const action = existingAgent ? 'updated' : 'granted';
    alert(`Access ${action} successfully!`);
    onClose();
  };

  const selectedAgentData = availableAgents.find(a => a.id === selectedAgent);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {existingAgent ? 'Update Agent Access' : 'Grant Access to Tax Agent'}
          </DialogTitle>
          <DialogDescription>
            Select a licensed RRA tax agent and specify what they can access
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Agent Selection */}
          {!existingAgent && (
            <div>
              <Label>Select Tax Agent *</Label>
              <Popover open={searchOpen} onOpenChange={setSearchOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between mt-1"
                  >
                    {selectedAgentData ? (
                      <span>{selectedAgentData.name} - {selectedAgentData.license}</span>
                    ) : (
                      <span className="text-gray-500">Search for licensed agent...</span>
                    )}
                    <Search className="w-4 h-4 ml-2" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[500px] p-0">
                  <Command>
                    <CommandInput placeholder="Search by name or license number..." />
                    <CommandList>
                      <CommandEmpty>No agents found.</CommandEmpty>
                      <CommandGroup>
                        {availableAgents.map((agent) => (
                          <CommandItem
                            key={agent.id}
                            onSelect={() => {
                              setSelectedAgent(agent.id);
                              setSearchOpen(false);
                            }}
                          >
                            <div className="flex items-center justify-between w-full">
                              <div>
                                <p>{agent.name}</p>
                                <p className="text-xs text-gray-500">{agent.license}</p>
                              </div>
                              <Badge variant="outline">{agent.region}</Badge>
                            </div>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
            </div>
          )}

          {existingAgent && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600">Current Agent</p>
              <p className="text-[#007A4D]">{existingAgent.name}</p>
              <p className="text-xs text-gray-500">{existingAgent.license}</p>
            </div>
          )}

          {/* Access Privileges */}
          <div>
            <Label className="mb-3 block">Access Privileges</Label>
            <div className="space-y-3 border rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="viewRecords"
                  checked={privileges.viewRecords}
                  onCheckedChange={(checked) =>
                    setPrivileges({ ...privileges, viewRecords: checked as boolean })
                  }
                />
                <div className="flex-1">
                  <Label htmlFor="viewRecords" className="cursor-pointer flex items-center gap-2">
                    <Eye className="w-4 h-4 text-gray-500" />
                    View Tax Records
                  </Label>
                  <p className="text-xs text-gray-500 mt-1">
                    Agent can view your tax filings, returns, and payment history (read-only)
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Checkbox
                  id="editImports"
                  checked={privileges.editImports}
                  onCheckedChange={(checked) =>
                    setPrivileges({ ...privileges, editImports: checked as boolean })
                  }
                />
                <div className="flex-1">
                  <Label htmlFor="editImports" className="cursor-pointer flex items-center gap-2">
                    <Edit className="w-4 h-4 text-gray-500" />
                    Edit Import Declarations
                  </Label>
                  <p className="text-xs text-gray-500 mt-1">
                    Agent can update and submit import/export declarations on your behalf
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Checkbox
                  id="downloadRecords"
                  checked={privileges.downloadRecords}
                  onCheckedChange={(checked) =>
                    setPrivileges({ ...privileges, downloadRecords: checked as boolean })
                  }
                />
                <div className="flex-1">
                  <Label htmlFor="downloadRecords" className="cursor-pointer flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-gray-500" />
                    Download Records
                  </Label>
                  <p className="text-xs text-gray-500 mt-1">
                    Agent can download copies of your tax documents and receipts
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 pt-3 border-t">
                <Checkbox
                  id="noPassword"
                  checked={privileges.noPassword}
                  disabled
                />
                <div className="flex-1">
                  <Label htmlFor="noPassword" className="cursor-pointer flex items-center gap-2 text-gray-500">
                    <Lock className="w-4 h-4" />
                    No Password Access (Always Enabled)
                  </Label>
                  <p className="text-xs text-gray-500 mt-1">
                    Agents access through this portal only - they never need your eTax password
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Security Warning */}
          <Alert className="border-[#007A4D] bg-green-50">
            <Shield className="w-4 h-4 text-[#007A4D]" />
            <AlertDescription>
              <strong>Limited access protects your data.</strong> The agent will only have the specific 
              permissions you grant, and all their actions are logged. You can revoke access at any time.
            </AlertDescription>
          </Alert>

          {/* Warning about granting too much access */}
          {privileges.editImports && privileges.downloadRecords && (
            <Alert className="border-yellow-600 bg-yellow-50">
              <AlertTriangle className="w-4 h-4 text-yellow-600" />
              <AlertDescription>
                You're granting extensive access. Make sure you trust this agent and they are 
                properly licensed by RRA.
              </AlertDescription>
            </Alert>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              className="bg-[#007A4D] hover:bg-[#006640]"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              {existingAgent ? 'Update Access' : 'Grant Access'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
