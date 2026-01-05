import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Progress } from '../ui/progress';
import { Checkbox } from '../ui/checkbox';
import { Alert, AlertDescription } from '../ui/alert';
import { ChevronLeft, ChevronRight, Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';

export function LicenseApplication() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    idNumber: '',
    email: '',
    phone: '',
    qualifications: '',
    experience: '',
    backgroundCheck: null as File | null,
    certificate: null as File | null,
    paymentConfirmation: null as File | null,
    feePaid: false,
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const handleFileUpload = (field: string, file: File | null) => {
    setFormData({ ...formData, [field]: file });
  };

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    alert('License application submitted successfully! The applicant will receive a confirmation email.');
    // Reset form
    setStep(1);
    setFormData({
      fullName: '',
      idNumber: '',
      email: '',
      phone: '',
      qualifications: '',
      experience: '',
      backgroundCheck: null,
      certificate: null,
      paymentConfirmation: null,
      feePaid: false,
    });
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Page Header */}
      <div>
        <h1 className="text-[#007A4D] mb-2">New License Application</h1>
        <p className="text-gray-600">Process a new tax agent license application</p>
      </div>

      {/* Progress Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Step {step} of {totalSteps}</span>
              <span className="text-[#007A4D]">{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="flex justify-between text-xs text-gray-500 mt-3">
              <span className={step >= 1 ? 'text-[#007A4D]' : ''}>Personal Info</span>
              <span className={step >= 2 ? 'text-[#007A4D]' : ''}>Requirements</span>
              <span className={step >= 3 ? 'text-[#007A4D]' : ''}>Documents</span>
              <span className={step >= 4 ? 'text-[#007A4D]' : ''}>Review</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      <Card>
        <CardHeader>
          <CardTitle>
            {step === 1 && 'Personal Information'}
            {step === 2 && 'Qualifications & Requirements'}
            {step === 3 && 'Document Upload'}
            {step === 4 && 'Review & Submit'}
          </CardTitle>
          <CardDescription>
            {step === 1 && 'Enter the applicant\'s personal details'}
            {step === 2 && 'Provide qualification and experience details'}
            {step === 3 && 'Upload required documents (max 5MB each)'}
            {step === 4 && 'Review all information before submission'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Step 1: Personal Information */}
          {step === 1 && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Enter full name"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="idNumber">National ID Number *</Label>
                  <Input
                    id="idNumber"
                    value={formData.idNumber}
                    onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
                    placeholder="1 XXXX X XXXXXXX X XX"
                    className="mt-1"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="applicant@example.com"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+250 7XX XXX XXX"
                    className="mt-1"
                  />
                </div>
              </div>
            </>
          )}

          {/* Step 2: Qualifications */}
          {step === 2 && (
            <>
              <div>
                <Label htmlFor="qualifications">Educational Qualifications *</Label>
                <Textarea
                  id="qualifications"
                  value={formData.qualifications}
                  onChange={(e) => setFormData({ ...formData, qualifications: e.target.value })}
                  placeholder="List degrees, certifications, and relevant education..."
                  className="mt-1"
                  rows={4}
                />
              </div>
              <div>
                <Label htmlFor="experience">Professional Experience *</Label>
                <Textarea
                  id="experience"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  placeholder="Describe relevant tax or accounting experience..."
                  className="mt-1"
                  rows={4}
                />
              </div>
              <Alert>
                <AlertCircle className="w-4 h-4" />
                <AlertDescription>
                  Minimum requirements: Bachelor's degree in Accounting/Finance or equivalent, and 3+ years of tax-related experience.
                </AlertDescription>
              </Alert>
            </>
          )}

          {/* Step 3: Documents */}
          {step === 3 && (
            <>
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#007A4D] transition-colors">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <Label htmlFor="backgroundCheck" className="cursor-pointer">
                    <span className="text-[#005EAA] hover:underline">Upload Background Check</span>
                    <span className="text-gray-600"> or drag and drop</span>
                  </Label>
                  <Input
                    id="backgroundCheck"
                    type="file"
                    className="hidden"
                    onChange={(e) => handleFileUpload('backgroundCheck', e.target.files?.[0] || null)}
                  />
                  {formData.backgroundCheck && (
                    <p className="text-sm text-[#007A4D] mt-2 flex items-center justify-center gap-1">
                      <CheckCircle className="w-4 h-4" />
                      {formData.backgroundCheck.name}
                    </p>
                  )}
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#007A4D] transition-colors">
                  <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <Label htmlFor="certificate" className="cursor-pointer">
                    <span className="text-[#005EAA] hover:underline">Upload Professional Certificate</span>
                    <span className="text-gray-600"> or drag and drop</span>
                  </Label>
                  <Input
                    id="certificate"
                    type="file"
                    className="hidden"
                    onChange={(e) => handleFileUpload('certificate', e.target.files?.[0] || null)}
                  />
                  {formData.certificate && (
                    <p className="text-sm text-[#007A4D] mt-2 flex items-center justify-center gap-1">
                      <CheckCircle className="w-4 h-4" />
                      {formData.certificate.name}
                    </p>
                  )}
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#007A4D] transition-colors">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <Label htmlFor="payment" className="cursor-pointer">
                    <span className="text-[#005EAA] hover:underline">Upload Payment Confirmation</span>
                    <span className="text-gray-600"> or drag and drop</span>
                  </Label>
                  <Input
                    id="payment"
                    type="file"
                    className="hidden"
                    onChange={(e) => handleFileUpload('paymentConfirmation', e.target.files?.[0] || null)}
                  />
                  {formData.paymentConfirmation && (
                    <p className="text-sm text-[#007A4D] mt-2 flex items-center justify-center gap-1">
                      <CheckCircle className="w-4 h-4" />
                      {formData.paymentConfirmation.name}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-4">
                <Checkbox
                  id="feePaid"
                  checked={formData.feePaid}
                  onCheckedChange={(checked) => setFormData({ ...formData, feePaid: checked as boolean })}
                />
                <Label htmlFor="feePaid" className="cursor-pointer">
                  License fee paid (RWF 50,000) - <a href="#" className="text-[#005EAA] hover:underline">View payment details</a>
                </Label>
              </div>
            </>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-[#007A4D] mb-3">Personal Information</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-600">Name:</span> {formData.fullName || 'Not provided'}
                  </div>
                  <div>
                    <span className="text-gray-600">ID:</span> {formData.idNumber || 'Not provided'}
                  </div>
                  <div>
                    <span className="text-gray-600">Email:</span> {formData.email || 'Not provided'}
                  </div>
                  <div>
                    <span className="text-gray-600">Phone:</span> {formData.phone || 'Not provided'}
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-[#007A4D] mb-3">Qualifications</h3>
                <p className="text-sm text-gray-700 mb-2">{formData.qualifications || 'Not provided'}</p>
                <h3 className="text-[#007A4D] mb-3 mt-4">Experience</h3>
                <p className="text-sm text-gray-700">{formData.experience || 'Not provided'}</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-[#007A4D] mb-3">Uploaded Documents</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    {formData.backgroundCheck ? (
                      <CheckCircle className="w-4 h-4 text-[#007A4D]" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-[#D32F2F]" />
                    )}
                    Background Check: {formData.backgroundCheck?.name || 'Not uploaded'}
                  </div>
                  <div className="flex items-center gap-2">
                    {formData.certificate ? (
                      <CheckCircle className="w-4 h-4 text-[#007A4D]" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-[#D32F2F]" />
                    )}
                    Professional Certificate: {formData.certificate?.name || 'Not uploaded'}
                  </div>
                  <div className="flex items-center gap-2">
                    {formData.paymentConfirmation ? (
                      <CheckCircle className="w-4 h-4 text-[#007A4D]" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-[#D32F2F]" />
                    )}
                    Payment Confirmation: {formData.paymentConfirmation?.name || 'Not uploaded'}
                  </div>
                  <div className="flex items-center gap-2">
                    {formData.feePaid ? (
                      <CheckCircle className="w-4 h-4 text-[#007A4D]" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-[#D32F2F]" />
                    )}
                    License fee payment confirmed
                  </div>
                </div>
              </div>

              <Alert>
                <CheckCircle className="w-4 h-4" />
                <AlertDescription>
                  Ready to submit! The applicant will receive an email notification and can track their application status through the portal.
                </AlertDescription>
              </Alert>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6 border-t">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={step === 1}
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Back
            </Button>
            {step < totalSteps ? (
              <Button
                onClick={handleNext}
                className="bg-[#007A4D] hover:bg-[#006640]"
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                className="bg-[#007A4D] hover:bg-[#006640]"
              >
                <CheckCircle className="w-4 h-4 mr-1" />
                Submit Application
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
