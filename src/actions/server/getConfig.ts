import type { Config } from '@/types/administrator/configTypes';

export async function getConfig(): Promise<Config | null> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/config`);

    if (!response.ok) {
      throw new Error(`Failed to fetch config: ${response.status} ${response.statusText}`);
    }

    const config: Config = await response.json();



    return config;
  } catch (error) {
    console.error('Error fetching config:', error);

    return null;
  }
}


export const dynamic = 'force-dynamic';
