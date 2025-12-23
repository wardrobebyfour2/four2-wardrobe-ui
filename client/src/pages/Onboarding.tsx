import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

// Define the steps
const steps = [
  { id: "intro", title: "Welcome" },
  { id: "profile", title: "Profile" },
  { id: "body", title: "Body Type" },
  { id: "measure-neck", title: "Neck" },
  { id: "measure-chest", title: "Chest" },
  { id: "measure-waist", title: "Waist" },
  { id: "measure-inseam", title: "Inseam" },
  { id: "style", title: "Style" },
  { id: "lifestyle", title: "Lifestyle" },
  { id: "complete", title: "Complete" }
];

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState({
    name: "",
    age: "",
    bodyType: "athletic",
    neck: "",
    chest: "",
    waist: "",
    inseam: "",
    style: "modern",
    lifestyle: "office",
  });

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Finish onboarding
      localStorage.setItem("four2_user", JSON.stringify(data));
      setLocation("/stylist");
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateData = (key: string, value: string) => {
    setData({ ...data, [key]: value });
  };

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="space-y-2 text-center">
          <h1 className="font-serif text-2xl font-bold tracking-tight">Setup Your Profile</h1>
          <p className="text-sm text-muted-foreground">Step {currentStep + 1} of {steps.length}: {steps[currentStep].title}</p>
          <Progress value={progress} className="h-1" />
        </div>

        <Card className="p-6 md:p-8 shadow-lg border-muted">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="min-h-[300px] flex flex-col justify-center"
          >
            {/* Step Content */}
            {currentStep === 0 && (
              <div className="space-y-6 text-center">
                <div className="mx-auto h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold mb-2">Welcome to Four2 Wardrobe</h2>
                  <p className="text-muted-foreground">Your personal AI stylist awaits. To provide the best recommendations, we need to know a bit about you.</p>
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">What should we call you?</Label>
                  <Input 
                    id="name" 
                    placeholder="John Doe" 
                    value={data.name} 
                    onChange={(e) => updateData("name", e.target.value)} 
                    data-testid="input-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input 
                    id="age" 
                    type="number" 
                    placeholder="30" 
                    value={data.age} 
                    onChange={(e) => updateData("age", e.target.value)} 
                    data-testid="input-age"
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <Label>How would you describe your body type?</Label>
                <RadioGroup value={data.bodyType} onValueChange={(v) => updateData("bodyType", v)} className="grid grid-cols-2 gap-4">
                  {["Slim", "Athletic", "Regular", "Heavy"].map((type) => (
                    <div key={type}>
                      <RadioGroupItem value={type.toLowerCase()} id={type} className="peer sr-only" />
                      <Label
                        htmlFor={type}
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:text-primary cursor-pointer transition-all"
                      >
                        {type}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}

            {/* Measurement Steps */}
            {[
              { step: 3, key: "neck", label: "Neck Size (inches)", placeholder: "15.5" },
              { step: 4, key: "chest", label: "Chest Size (inches)", placeholder: "40" },
              { step: 5, key: "waist", label: "Waist Size (inches)", placeholder: "32" },
              { step: 6, key: "inseam", label: "Inseam (inches)", placeholder: "30" },
            ].map((m) => (
              currentStep === m.step && (
                <div key={m.key} className="space-y-4 text-center">
                  <h3 className="text-lg font-medium">Let's get your measurements</h3>
                  <div className="space-y-2">
                    <Label htmlFor={m.key}>{m.label}</Label>
                    <Input 
                      id={m.key} 
                      type="number" 
                      className="text-center text-2xl h-16" 
                      placeholder={m.placeholder}
                      value={data[m.key as keyof typeof data]} 
                      onChange={(e) => updateData(m.key, e.target.value)}
                      data-testid={`input-${m.key}`}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">Approximate is fine. You can update this later.</p>
                </div>
              )
            ))}

            {currentStep === 7 && (
              <div className="space-y-4">
                <Label>What is your preferred style?</Label>
                <RadioGroup value={data.style} onValueChange={(v) => updateData("style", v)} className="space-y-2">
                  {[
                    { val: "classic", label: "Classic Tailoring", desc: "Timeless suits, structured blazers." },
                    { val: "modern", label: "Modern Minimalist", desc: "Clean lines, monochromatic, smart casual." },
                    { val: "rugged", label: "Rugged Heritage", desc: "Denim, leather, flannel, boots." },
                    { val: "avant", label: "Avant Garde", desc: "Experimental silhouettes and textures." },
                  ].map((s) => (
                    <div key={s.val} className="flex items-center space-x-2 border rounded-md p-3 hover:bg-accent/50 transition-colors">
                      <RadioGroupItem value={s.val} id={s.val} />
                      <Label htmlFor={s.val} className="flex-1 cursor-pointer">
                        <span className="block font-medium">{s.label}</span>
                        <span className="block text-xs text-muted-foreground">{s.desc}</span>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}

             {currentStep === 8 && (
              <div className="space-y-4">
                <Label>Primary Lifestyle Context?</Label>
                <RadioGroup value={data.lifestyle} onValueChange={(v) => updateData("lifestyle", v)} className="grid grid-cols-1 gap-2">
                  {["Corporate Office", "Creative Studio", "Remote / WFH", "Frequent Travel"].map((l) => (
                    <div key={l} className="flex items-center space-x-2 border rounded-md p-3">
                      <RadioGroupItem value={l.toLowerCase().replace(" ", "-")} id={l} />
                      <Label htmlFor={l} className="flex-1 cursor-pointer">{l}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}

            {currentStep === 9 && (
              <div className="space-y-6 text-center">
                <div className="mx-auto h-16 w-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                  <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold mb-2">Profile Complete</h2>
                  <p className="text-muted-foreground">Your AI stylist has been calibrated with your data.</p>
                </div>
                <div className="bg-muted p-4 rounded-md text-left text-sm space-y-1">
                  <p><strong>Name:</strong> {data.name || "Guest"}</p>
                  <p><strong>Style:</strong> {data.style}</p>
                  <p><strong>Waist:</strong> {data.waist}"</p>
                </div>
              </div>
            )}
          </motion.div>

          <div className="flex justify-between mt-8 pt-4 border-t">
            <Button variant="ghost" onClick={handleBack} disabled={currentStep === 0}>
              Back
            </Button>
            <Button onClick={handleNext} className="min-w-[100px]" data-testid="button-next">
              {currentStep === steps.length - 1 ? "Finish" : "Next"}
              {currentStep !== steps.length - 1 && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
