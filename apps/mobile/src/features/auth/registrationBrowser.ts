import * as WebBrowser from 'expo-web-browser';
import { websiteUrl } from '../catalog/catalogApi';

export async function openRegistrationPage(): Promise<void> {
  const url = websiteUrl('/account/join');
  if (!url) throw new Error('Registration page is unavailable');
  await WebBrowser.openBrowserAsync(url);
}
