'use server';

import { ideAssistant } from '@/ai/flows/ide-assistance';

export async function getIdeSuggestions(code: string) {
  try {
    if (!code) {
      return { error: 'Project code is empty. Please enter some code in the editor.' };
    }

    const result = await ideAssistant({ projectCode: code });
    if (!result.suggestions || result.suggestions.length === 0) {
      return { suggestions: ['No specific suggestions found. Try adding more code for better analysis.'] };
    }
    return { suggestions: result.suggestions };
  } catch (error) {
    console.error(error);
    return { error: 'An error occurred while getting IDE suggestions. Please try again.' };
  }
}

// NOTE: The 'any' type is used here because the structure of the GitHub API response can be complex.
// For a production app, you would want to define more specific types based on the GitHub API documentation.
export async function getBuildHistory(): Promise<{ builds?: any[]; error?: string }> {
  // TODO: Replace this mock data with actual GitHub API calls.
  // You will need to use the GitHub API to fetch workflow runs and their associated artifacts.
  // 1. Authenticate with the GitHub API (usually with a Personal Access Token stored as an environment variable).
  // 2. Use the 'List workflow runs for a repository' endpoint.
  //    (e.g., GET /repos/{owner}/{repo}/actions/workflows/{workflow_id}/runs)
  // 3. For each run, use the 'List workflow run artifacts' endpoint to get artifact details.
  //    (e.g., GET /repos/{owner}/{repo}/actions/runs/{run_id}/artifacts)
  
  // You'll need to know your repository owner, name, and the workflow ID from your `android-ci.yml` file.

  console.log("Fetching build history...");
  // Simulating a network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  try {
    // This is where you would make your fetch call to the GitHub API.
    // For now, we return mock data.
    const mockBuilds = [
      { id: 'run-1', name: 'app-debug.apk', status: 'completed', conclusion: 'success', created_at: new Date().toISOString(), html_url: '#', artifact_url_suffix: '1/artifacts' },
      { id: 'run-2', name: 'app-debug-bundle.aab', status: 'completed', conclusion: 'success', created_at: new Date(Date.now() - 5 * 60000).toISOString(), html_url: '#', artifact_url_suffix: '2/artifacts' },
      { id: 'run-3', name: 'app-debug.apk', status: 'completed', conclusion: 'failure', created_at: new Date(Date.now() - 10 * 60000).toISOString(), html_url: '#' },
      { id: 'run-4', name: 'app-debug.apk', status: 'in_progress', conclusion: null, created_at: new Date(Date.now() - 15 * 60000).toISOString(), html_url: '#' },
    ];

    return { builds: mockBuilds };

  } catch (error) {
    console.error('Error fetching build history from GitHub:', error);
    return { error: 'Failed to fetch build history.' };
  }
}