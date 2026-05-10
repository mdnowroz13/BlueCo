import { useFeatures } from './queries/useFeatures';

export function useFeatureFlag(flagKey: string): boolean {
  // Use the existing features query
  const { data: rawData, isLoading } = useFeatures();

  // If loading or no data, default to false
  if (isLoading || !rawData) return false;

  const features = Array.isArray(rawData) ? rawData : rawData.data || [];
  
  const feature = features.find((f: any) => f.key === flagKey);
  
  return feature ? feature.enabled : false;
}
