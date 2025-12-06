import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Upload } from 'lucide-react';
import Image from 'next/image';

export function ProjectSection() {
  const appLogo = PlaceHolderImages.find((img) => img.id === 'app-logo');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Project</CardTitle>
      </CardHeader>
      <CardContent className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="appName">App Name</Label>
              <Input id="appName" placeholder="My Awesome App" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="appVersion">Version</Label>
              <Input id="appVersion" placeholder="1.0.0" />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Project Files</Label>
            <Button variant="outline" className="w-full">
              <Upload className="mr-2 h-4 w-4" />
              Upload Project or Drop Files Here
            </Button>
          </div>
        </div>
        <div className="space-y-2 flex flex-col items-center justify-center">
          <Label>App Logo</Label>
          <div className="flex flex-col items-center gap-2">
            {appLogo && (
              <Image
                src={appLogo.imageUrl}
                alt={appLogo.description}
                data-ai-hint={appLogo.imageHint}
                width={128}
                height={128}
                className="rounded-lg border-2 border-dashed border-border p-2"
              />
            )}
            <Button variant="outline" size="sm">
              <Upload className="mr-2 h-4 w-4" />
              Upload Logo
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
