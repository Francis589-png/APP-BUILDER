'use client';

import { Download, Package, Clock, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

type Build = {
  id: string;
  type: 'APK' | 'AAB';
  version: string;
  status: 'Completed' | 'Building' | 'Failed';
  timestamp: string;
  downloadUrl?: string;
};

const mockBuilds: Build[] = [
  { id: 'build-1', type: 'APK', version: '1.0.0', status: 'Completed', timestamp: '2024-07-29 10:30 AM', downloadUrl: '#' },
  { id: 'build-2', type: 'AAB', version: '1.0.0', status: 'Completed', timestamp: '2024-07-29 10:25 AM', downloadUrl: '#' },
  { id: 'build-3', type: 'APK', version: '0.9.9', status: 'Failed', timestamp: '2024-07-28 05:15 PM' },
  { id: 'build-4', type: 'APK', version: '0.9.8', status: 'Building', timestamp: '2024-07-29 11:00 AM' },
];

const StatusIcon = ({ status }: { status: Build['status'] }) => {
  switch (status) {
    case 'Completed':
      return <CheckCircle className="h-4 w-4 text-green-500" />;
    case 'Building':
      return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />;
    case 'Failed':
      return <XCircle className="h-4 w-4 text-red-500" />;
    default:
      return null;
  }
};

export function BuildHistory() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Build History</CardTitle>
        <CardDescription>View the status of your recent builds and download artifacts.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead>Version</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Timestamp</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockBuilds.map((build) => (
              <TableRow key={build.id}>
                <TableCell>
                  <Badge variant={build.type === 'AAB' ? 'secondary' : 'default'} className="flex items-center w-fit">
                    <Package className="mr-1 h-3 w-3" />
                    {build.type}
                  </Badge>
                </TableCell>
                <TableCell>{build.version}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <StatusIcon status={build.status} />
                    <span>{build.status}</span>
                  </div>
                </TableCell>
                <TableCell>
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4"/>
                        {build.timestamp}
                    </div>
                </TableCell>
                <TableCell className="text-right">
                  {build.status === 'Completed' && build.downloadUrl ? (
                    <Button asChild size="sm">
                      <a href={build.downloadUrl}>
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </a>
                    </Button>
                  ) : (
                    <Button size="sm" disabled>
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
