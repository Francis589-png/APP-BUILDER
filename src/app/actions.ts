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
  const owner = process.env.GITHUB_OWNER;
  const repo = process.env.GITHUB_REPO;
  const token = process.env.GITHUB_TOKEN;

  if (!owner || !repo || !token) {
    return { error: 'GitHub environment variables (GITHUB_OWNER, GITHUB_REPO, GITHUB_TOKEN) are not set.' };
  }

  const workflowFileName = 'android-ci.yml';
  const githubApiUrl = `https://api.github.com/repos/${owner}/${repo}/actions/workflows/${workflowFileName}/runs`;

  try {
    const response = await fetch(githubApiUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Accept': 'application/vnd.github.v3+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
       // Revalidate every 30 seconds
      next: { revalidate: 30 }
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('GitHub API Error:', errorData);
      return { error: `Failed to fetch workflow runs: ${errorData.message || response.statusText}` };
    }

    const { workflow_runs } = await response.json();

    // For each run, fetch its artifacts
    const buildsWithArtifacts = await Promise.all(workflow_runs.map(async (run: any) => {
      const artifactsUrl = run.artifacts_url;
      const artifactsResponse = await fetch(artifactsUrl, {
         headers: {
            Authorization: `Bearer ${token}`,
            'Accept': 'application/vnd.github.v3+json',
            'X-GitHub-Api-Version': '2022-11-28',
        },
        next: { revalidate: 30 }
      });

      if (!artifactsResponse.ok) {
        console.error(`Failed to fetch artifacts for run ${run.id}`);
        // Return the run without artifacts if fetching fails
        return { ...run, artifacts: [] }; 
      }

      const { artifacts } = await artifactsResponse.json();
      
      // We only care about the APK and AAB for this app.
      const relevantArtifacts = artifacts.filter((artifact: any) => 
        !artifact.expired && (artifact.name === 'app-debug' || artifact.name === 'app-debug-bundle')
      );

      return { ...run, artifacts: relevantArtifacts };
    }));


    return { builds: buildsWithArtifacts };

  } catch (error: any) {
    console.error('Error fetching build history from GitHub:', error);
    return { error: `Failed to fetch build history: ${error.message}` };
  }
}

export async function triggerBuild(): Promise<{ success?: boolean; error?: string }> {
  const owner = process.env.GITHUB_OWNER;
  const repo = process.env.GITHUB_REPO;
  const token = process.env.GITHUB_TOKEN;

  if (!owner || !repo || !token) {
    return { error: 'GitHub environment variables (GITHUB_OWNER, GITHUB_REPO, GITHUB_TOKEN) are not set.' };
  }

  const workflowFileName = 'android-ci.yml';
  const githubApiUrl = `https://api.github.com/repos/${owner}/${repo}/actions/workflows/${workflowFileName}/dispatches`;

  try {
    const response = await fetch(githubApiUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Accept': 'application/vnd.github.v3+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ref: 'main', // The branch to run the workflow on
      }),
    });

    if (response.status !== 204) {
      const errorData = await response.json();
      console.error('GitHub API Error (triggerBuild):', errorData);
      return { error: `Failed to trigger build: ${errorData.message || response.statusText}` };
    }

    return { success: true };
  } catch (error: any) {
    console.error('Error triggering build:', error);
    return { error: `Failed to trigger build: ${error.message}` };
  }
}
