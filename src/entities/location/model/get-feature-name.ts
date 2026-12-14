import { FEATURE_CODE_LABELS } from './feature-code-labels';

type FeatureCode = keyof typeof FEATURE_CODE_LABELS;
type FeatureName = (typeof FEATURE_CODE_LABELS)[FeatureCode] | 'Other';

function isFeatureCode(value: string): value is FeatureCode {
  return Object.hasOwn(FEATURE_CODE_LABELS, value);
}
export function getFeatureName(featureCode: string): FeatureName {
  if (isFeatureCode(featureCode)) {
    return FEATURE_CODE_LABELS[featureCode];
  }

  return 'Other';
}
