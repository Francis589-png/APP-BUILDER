'use client';

import { Download, Package, Clock, CheckCircle, XCircle, Loader2, RefreshCw } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useEffect, useState, useTransition } from 'react';
import { getBuildHistory } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { formatDistanceToNow } from 'date-fns';


type Build = {
  id: string;
  name: string;
  status: 'completed' | 'in_progress' | 'queued';
  conclusion: 'success' | 'failure' | 'cancelled' | null;
  created_at: string;
  html_url: string;
  // This would be constructed to point to your artifact download endpoint
  downloadUrl?: string; 
};

const getBuildStatus = (build: Build) => {
  if (build.status !== 'completed') {
    return 'Building';
  }
  if (build.conclusion === 'success') {
    return 'Completed';
  }
  if (build.conclusion === 'failure') {
    return 'Failed';
  }
  return 'Cancelled';
}

const StatusIcon = ({ status }: { status: string }) => {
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
  const [builds, setBuilds] = useState<Build[]>([]);
  const [isFetching, startFetching] = useTransition();
  const { toast } = useToast();

  const fetchBuilds = () => {
    startFetching(async () => {
      const { builds: fetchedBuilds, error } = await getBuildHistory();
      if (error) {
        toast({
          variant: 'destructive',
          title: 'Error fetching builds',
          description: error,
        });
        setBuilds([]);
      } else {
        // Here you would transform the GitHub API response to the Build type.
        // For example, you would determine the download URL for each artifact.
        const transformedBuilds = (fetchedBuilds || []).map(b => ({
            ...b,
            downloadUrl: b.conclusion === 'success' ? `${b.html_url.substring(0, b.html_url.lastIndexOf('/'))}/artifacts` : undefined
        }));
        setBuilds(transformedBuilds as Build[]);
      }
    });
  };

  useEffect(() => {
    fetchBuilds();
  }, []);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Build History</CardTitle>
            <CardDescription>View the status of your recent builds and download artifacts.</CardDescription>
        </div>
        <Button onClick={fetchBuilds} disabled={isFetching} size="sm" variant="outline">
            <RefreshCw className={`h-4 w-4 ${isFetching ? 'animate-spin' : ''}`} />
            <span className="ml-2 hidden sm:inline">Refresh</span>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Artifact</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Timestamp</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isFetching && builds.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                        <div className="flex justify-center items-center">
                            <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                            <span>Loading build history...</span>
                        </div>
                    </TableCell>
                </TableRow>
            ) : !isFetching && builds.length === 0 ? (
                 <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                        No builds found. Push a commit to start a new build.
                    </TableCell>
                </TableRow>
            ) : (
                builds.map((build) => {
                    const status = getBuildStatus(build);
                    const fileType = build.name.endsWith('.aab') ? 'AAB' : 'APK';
                    return (
                      <TableRow key={build.id}>
                        <TableCell>
                          <Badge variant={fileType === 'AAB' ? 'secondary' : 'default'} className="flex items-center w-fit">
                            <Package className="mr-1 h-3 w-3" />
                            {fileType}
                          </Badge>
                          <div className="text-xs text-muted-foreground mt-1 truncate" title={build.name}>{build.name}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <StatusIcon status={status} />
                            <span>{status}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Clock className="h-4 w-4"/>
                                {formatDistanceToNow(new Date(build.created_at), { addSuffix: true })}
                            </div>
                        </TableCell>
                        <TableCell className="text-right">
                          {status === 'Completed' && build.downloadUrl ? (
                            <Button asChild size="sm">
                              <a href={build.downloadUrl} target="_blank" rel="noopener noreferrer">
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
                    )
                })
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}