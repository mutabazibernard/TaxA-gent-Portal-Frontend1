import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Lock } from 'lucide-react';
import rraLogo from 'figma:asset/e686ed0804a4cc454121e4635af36398ddb2058a.png';
import type { UserRole } from '../App';

interface LoginScreenProps {
  onLogin: (role: UserRole, credentials: { email: string; password: string }) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<string>('admin');
  const [mfaEnabled, setMfaEnabled] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(role as UserRole, { email, password });
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="bg-white rounded-t-lg p-8 border-b">
          <div className="flex flex-col items-center mb-6">
            <img src={rraLogo} alt="RRA Logo" className="h-20 mb-4" />
            <h1 className="text-2xl text-[#2D2D2D] text-center">Rwanda Revenue Authority</h1>
            <p className="text-gray-600 text-sm mt-1">Tax Agent Portal</p>
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-b-lg p-8 shadow-xl border border-t-0">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="email" className="text-[#2D2D2D]">Email / TIN</Label>
              <Input
                id="email"
                type="text"
                placeholder="Enter your email or TIN"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1.5"
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-[#2D2D2D]">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1.5"
              />
            </div>

            <div>
              <Label htmlFor="role" className="text-[#2D2D2D]">Login as</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">RRA Administrator</SelectItem>
                  <SelectItem value="agent">Tax Agent</SelectItem>
                  <SelectItem value="taxpayer">Taxpayer</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="mfa"
                checked={mfaEnabled}
                onCheckedChange={(checked) => setMfaEnabled(checked as boolean)}
              />
              <Label htmlFor="mfa" className="text-sm cursor-pointer text-gray-600">
                Enable Multi-Factor Authentication
              </Label>
            </div>

            <Button type="submit" className="w-full bg-[#2D9F6C] hover:bg-[#268C5F] h-11">
              <Lock className="w-4 h-4 mr-2" />
              Sign In Securely
            </Button>

            <div className="text-center">
              <button type="button" className="text-sm text-[#2D9F6C] hover:underline">
                Forgot Password?
              </button>
            </div>
          </form>

          {/* Footer Links */}
          <div className="mt-6 pt-6 border-t text-center text-sm text-gray-600">
            <p>Need help? Visit:</p>
            <div className="flex gap-4 justify-center mt-2">
              <a href="https://etax.rra.gov.rw/" className="text-[#2D9F6C] hover:underline">eTax Portal</a>
              <span>•</span>
              <a href="https://myrratest.rra.gov.rw/main/signup/indexNoTinUser" className="text-[#2D9F6C] hover:underline">MyRRA</a>
              <span>•</span>
              <a href="https://www.rra.gov.rw/en/contact-us" className="text-[#2D9F6C] hover:underline">Support</a>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-4 text-center text-gray-600 text-sm bg-gray-50 rounded-lg p-3 border">
          <Lock className="w-4 h-4 inline mr-1" />
          Secure government portal - Your data is protected
        </div>
      </div>
    </div>
  );
}
