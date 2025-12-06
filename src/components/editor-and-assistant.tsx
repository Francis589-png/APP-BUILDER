'use client';

import { useState } from 'react';
import { getIdeSuggestions, triggerBuild } from '@/app/actions';
import { Bot, Cpu, Package, PackageCheck, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { IdeLogos } from './ide-logos';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { BuildHistory } from './build-history';

const placeholderCode = `package com.example.appforge

import androidx.appcompat.app.AppCompatActivity
import android.os.Bundle
import android.widget.TextView

class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        val greetingTextView: TextView = findViewById(R.id.greetingTextView)
        greetingTextView.text = "Hello from AppForge Studio!"
    }
}`;

export function EditorAndAssistant() {
  const [code, setCode] = useState(placeholderCode);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [isBuilding, setIsBuilding] = useState(false);
  const { toast } = useToast();

  const handleGetSuggestions = async () => {
    setIsSuggesting(true);
    setSuggestions([]);
    const result = await getIdeSuggestions(code);
    setIsSuggesting(false);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    } else if (result.suggestions) {
      setSuggestions(result.suggestions);
    }
  };

  const handleTriggerBuild = async () => {
    setIsBuilding(true);
    const result = await triggerBuild();
    setIsBuilding(false);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Build Failed to Start',
        description: result.error,
      });
    } else {
      toast({
        title: 'Build Started',
        description: 'A new build has been triggered on GitHub Actions. Check the Build History for progress.',
      });
    }
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Code & Build</CardTitle>
          <CardDescription>
            Edit your code, get AI-powered IDE tips, and build your application.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4 text-center">Supported IDEs</h3>
            <IdeLogos />
          </div>

          <div className="space-y-2">
            <label htmlFor="code-editor" className="text-sm font-medium">
              Code Editor
            </label>
            <Textarea
              id="code-editor"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter your project code here..."
              className="min-h-[300px] font-code bg-background/50 text-base"
              aria-label="Code Editor"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            <div className="md:col-span-1 space-y-4">
               <Button onClick={handleGetSuggestions} disabled={isSuggesting || isBuilding} className="w-full">
                {isSuggesting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Bot className="mr-2 h-4 w-4" />
                )}
                {isSuggesting ? 'Analyzing...' : 'Get IDE Suggestions'}
              </Button>
              <div className="space-y-2">
                <Button onClick={handleTriggerBuild} disabled={isBuilding} className="w-full" variant="secondary">
                   {isBuilding ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Package className="mr-2 h-4 w-4" />
                  )}
                  {isBuilding ? 'Building...' : 'Build APK & AAB'}
                </Button>
              </div>
            </div>
            <div className="md:col-span-2">
              {isSuggesting && (
                 <div className="flex items-center justify-center h-full min-h-[150px]">
                   <Loader2 className="h-8 w-8 animate-spin text-primary" />
                   <p className="ml-4 text-muted-foreground">Generating suggestions...</p>
                 </div>
              )}
              {!isSuggesting && suggestions.length > 0 && (
                  <Alert>
                    <Cpu className="h-4 w-4" />
                    <AlertTitle>IDE Suggestions</AlertTitle>
                    <AlertDescription>
                      <ul className="list-disc pl-5 space-y-2 mt-2">
                        {suggestions.map((suggestion, index) => (
                          <li key={index}>{suggestion}</li>
                        ))}
                      </ul>
                    </AlertDescription>
                  </Alert>
              )}
              {!isSuggesting && suggestions.length === 0 && (
                  <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg h-full min-h-[150px]">
                      <Bot className="h-8 w-8 text-muted-foreground mb-2" />
                      <p className="text-muted-foreground">AI suggestions will appear here.</p>
                  </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
      <BuildHistory />
    </div>
  );
}
